import { expect, expectTypeOf, it } from "vitest";
import { ProxyRequestClient } from "../src/index.js";
import type {
  CheckoutQuote,
  IspCartPurchaseRequest,
  IspCartReservation,
  IspCartReservedOrder,
  IspCredentialRequest,
  PasswordModeEnum,
  RenewalQuote,
  StaticCheckoutQuoteRequest,
  StaticCheckoutRequest,
  StaticPasswordResetRequest,
} from "../src/models.js";

const orderId = "21040a7e-82de-4c46-80df-d3eb7c62b746";
const offerId = "ad416ba3-2913-4c84-8432-1468a67765b2";

it("reads a plain-text endpoint export with its order and protocol filters", async () => {
  const text = "socks5://test:example@192.0.2.1:1080";
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      const url = new URL(request.url);
      expect(url.pathname).toBe("/api/v1/static/export");
      expect(url.searchParams.get("order_id")).toBe(orderId);
      expect(url.searchParams.get("protocol")).toBe("socks5");
      return new Response(text, { headers: { "Content-Type": "text/plain" } });
    },
  });
  const result = await client.staticProxies.exportUrls({ orderId, protocol: "socks5" });
  expectTypeOf(result).toEqualTypeOf<string>();
  expect(result).toBe(text);
});

it("reuses a legacy purchase key for the header and preserves the error code", async () => {
  const requestBody = { offer_id: offerId, idempotency_key: "automation-test" };
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      expect(request.headers.get("Idempotency-Key")).toBe(requestBody.idempotency_key);
      expect(await request.json()).toEqual(requestBody);
      return Response.json({ code: "idempotency_conflict" }, { status: 409 });
    },
  });
  await expect(client.orders.reserve({ body: requestBody })).rejects.toMatchObject({
    code: "idempotency_conflict",
    idempotencyKey: requestBody.idempotency_key,
  });
});

it("reserves multiple ISP terms and retries the same cart with the same key", async () => {
  const body: IspCartPurchaseRequest = {
    groups: [
      {
        term_id: "57de15c0-1e46-4347-98a6-f03369233258",
        items: [{ quantity: 1, location: { country_code: "us" } }],
      },
      {
        term_id: "c5b51265-2dad-46b1-8cc6-ee9b01f5a782",
        items: [{ quantity: 2, location: { country_code: "de" } }],
      },
    ],
    idempotency_key: "isp-cart-1",
    independent_credentials: true,
  };
  const reservation: IspCartReservation = {
    independent_credentials: true,
    order_id: orderId,
    orders: [
      {
        order_id: orderId,
        term_id: "57de15c0-1e46-4347-98a6-f03369233258",
        quantity: 1,
        items: [{ quantity: 1, location: { country_code: "us" }, unit_price_cents: 600 }],
      },
      {
        order_id: "e4837a62-5242-4c2b-ab03-1b06d063c56f",
        term_id: "c5b51265-2dad-46b1-8cc6-ee9b01f5a782",
        quantity: 2,
        items: [{ quantity: 2, location: { country_code: "de" }, unit_price_cents: 200 }],
      },
    ],
    reserved_until: "2026-07-01T12:30:00Z",
  };
  const requests: Request[] = [];
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      if (requests.length === 1) throw new TypeError("connection reset");
      if (requests.length === 2) {
        return Response.json(
          { code: "idempotency_in_progress" },
          { status: 409, headers: { "Retry-After": "0" } },
        );
      }
      if (requests.length > 3) {
        return Response.json({ code: "idempotency_conflict" }, { status: 409 });
      }
      return Response.json(reservation, {
        status: 201,
        headers: { "Idempotency-Replayed": "true" },
      });
    },
  });

  const response = await client.orders.reserveIspCartWithResponse({ body });
  expectTypeOf(response.data).toEqualTypeOf<IspCartReservation>();
  expectTypeOf(response.data.orders).toEqualTypeOf<IspCartReservedOrder[]>();
  expect(response).toMatchObject({ data: reservation, statusCode: 201, idempotencyReplayed: true });
  expect(requests).toHaveLength(3);
  for (const request of requests) {
    expect(request.method).toBe("POST");
    expect(new URL(request.url).pathname).toBe("/api/v1/orders/isp-cart/purchase");
    expect(request.headers.get("Idempotency-Key")).toBe(body.idempotency_key);
    expect(await request.json()).toEqual(body);
  }

  const changedCart = { ...body, groups: body.groups.slice(0, 1) };
  await expect(client.orders.reserveIspCart({ body: changedCart })).rejects.toMatchObject({
    statusCode: 409,
    code: "idempotency_conflict",
    idempotencyKey: body.idempotency_key,
  });
  expect(requests).toHaveLength(4);
});

it.each<PasswordModeEnum>(["unique", "shared"])(
  "sends the %s password mode in a paid ISP checkout",
  async (passwordMode) => {
    const idempotencyKey = "isp-checkout";
    const body = {
      expected_total: 1000,
      gateway: "manual",
      password_mode: passwordMode,
      status: "paid",
    } as const;
    const client = ProxyRequestClient.withApiKey("synthetic", {
      fetch: async (input, init) => {
        const request = new Request(input, init);
        expect(new URL(request.url).pathname).toBe(`/api/v1/orders/${orderId}/checkout`);
        expect(request.headers.get("Idempotency-Key")).toBe(idempotencyKey);
        expect(await request.json()).toEqual(body);
        return Response.json({ id: "invoice" }, { status: 201 });
      },
    });
    await client.orders.checkout({ id: orderId, idempotencyKey, body });
  },
);

it.each<PasswordModeEnum>(["unique", "shared"])(
  "checks credential support and replays %s ISP credentials in reservation order",
  async (passwordMode) => {
    const billing: StaticCheckoutQuoteRequest = { gateway: "manual" };
    const quoteBody: CheckoutQuote = {
      total: 1200,
      currency: "USD",
      groups: [],
      supports_explicit_credentials: true,
    };
    const credentials: IspCredentialRequest[] = [
      { username: "1".repeat(24), password: "a".repeat(24) },
      { username: "2".repeat(24), password: (passwordMode === "shared" ? "a" : "b").repeat(24) },
    ];
    const purchases: Request[] = [];
    const client = ProxyRequestClient.withApiKey("synthetic", {
      fetch: async (input, init) => {
        const request = new Request(input, init);
        if (new URL(request.url).pathname === `/api/v1/orders/${orderId}/checkout/quote`) {
          expect(await request.json()).toEqual(billing);
          return Response.json(quoteBody);
        }
        purchases.push(request);
        if (purchases.length === 1) throw new TypeError("connection reset");
        return Response.json({ id: "invoice" }, { status: 201 });
      },
    });
    const quote = await client.orders.quoteCheckout({ id: orderId, body: billing });
    expectTypeOf(quote.supports_explicit_credentials).toEqualTypeOf<boolean | undefined>();
    expect(quote.supports_explicit_credentials).toBe(true);
    const body: StaticCheckoutRequest = {
      ...billing,
      expected_total: quote.total,
      status: "paid",
      password_mode: passwordMode,
      credentials,
    };
    await client.orders.checkout({ id: orderId, idempotencyKey: "isp-pairs", body });
    expect(purchases).toHaveLength(2);
    for (const request of purchases) {
      expect(new URL(request.url).pathname).toBe(`/api/v1/orders/${orderId}/checkout`);
      expect(request.headers.get("Idempotency-Key")).toBe("isp-pairs");
      expect(await request.json()).toEqual(body);
    }
  },
);

it("supports previous checkout request objects and quotes without the capability flag", async () => {
  const body: StaticCheckoutRequest = { gateway: "manual" };
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async () => Response.json({ total: 100, currency: "USD", groups: [] }),
  });
  const quote = await client.orders.quoteCheckout({ id: orderId, body });
  expect(quote.supports_explicit_credentials).toBeUndefined();
});

it("keeps password mode and paid status optional for legacy checkout", async () => {
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      expect(await new Request(input, init).json()).toEqual({ gateway: "balance" });
      return Response.json({ id: "invoice" }, { status: 201 });
    },
  });
  await client.orders.checkout({ id: orderId, body: { gateway: "balance" } });
});

it("returns ISP renewal expiry projections and sends paid status with the renewal invoice", async () => {
  const selection = {
    all_endpoints: true,
    invoice: { gateway: "manual" as const },
    term_id: "57de15c0-1e46-4347-98a6-f03369233258",
  };
  const quoteBody: RenewalQuote = {
    currency: "USD",
    endpoint_ids: ["78b4ccde-49a7-4e1d-99ce-b56b875d8a11", "e4837a62-5242-4c2b-ab03-1b06d063c56f"],
    extended_until: "2026-12-15T12:30:00Z",
    extended_until_latest: "2026-12-16T12:30:00Z",
    quantity: 2,
    total: 600,
  };
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      const path = new URL(request.url).pathname;
      if (path === `/api/v1/orders/${orderId}/renew/quote`) {
        expect(await request.json()).toEqual(selection);
        return Response.json(quoteBody);
      }
      expect(path).toBe(`/api/v1/orders/${orderId}/renew`);
      expect(request.headers.get("Idempotency-Key")).toBe("isp-renewal");
      expect(await request.json()).toEqual({
        ...selection,
        expected_total: quoteBody.total,
        invoice: { gateway: "manual", status: "paid" },
      });
      return Response.json({ id: "invoice" }, { status: 201 });
    },
  });
  const quote = await client.orders.quoteRenewal({ id: orderId, body: selection });
  expect(quote).toEqual(quoteBody);
  await client.orders.renew({
    id: orderId,
    idempotencyKey: "isp-renewal",
    body: {
      ...selection,
      expected_total: quote.total,
      invoice: { ...selection.invoice, status: "paid" },
    },
  });
});

it("sends an explicit password for a single ISP endpoint", async () => {
  const endpointId = "78b4ccde-49a7-4e1d-99ce-b56b875d8a11";
  const body: StaticPasswordResetRequest = { password: "a".repeat(24) };
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      const url = new URL(request.url);
      expect(url.pathname).toBe(`/api/v1/orders/${orderId}/proxy-password/reset`);
      expect(url.searchParams.get("endpoint_id")).toBe(endpointId);
      expect(request.headers.get("Idempotency-Key")).toBe("isp-explicit-reset");
      expect(await request.json()).toEqual(body);
      return Response.json({ success: true }, { status: 202 });
    },
  });
  await client.orders.resetProxyPassword({
    id: orderId,
    endpointId,
    idempotencyKey: "isp-explicit-reset",
    body,
  });
});

it.each([200, 202])("returns HTTP %i for shared and provider password resets", async (status) => {
  const endpointId = status === 202 ? "78b4ccde-49a7-4e1d-99ce-b56b875d8a11" : undefined;
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      const url = new URL(request.url);
      expect(request.method).toBe("POST");
      expect(url.pathname).toBe(`/api/v1/orders/${orderId}/proxy-password/reset`);
      expect(url.searchParams.get("endpoint_id")).toBe(endpointId ?? null);
      expect(request.headers.get("Idempotency-Key")).toBe("isp-reset");
      return Response.json({ success: true, message: "ok" }, { status });
    },
  });
  const response = await client.orders.resetProxyPasswordWithResponse({
    id: orderId,
    idempotencyKey: "isp-reset",
    ...(endpointId ? { endpointId } : {}),
  });
  expect(response.statusCode).toBe(status);
  expect(response.data.success).toBe(true);
});
