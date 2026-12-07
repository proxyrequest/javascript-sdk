import { expect, expectTypeOf, it } from "vitest";
import { ProxyRequestClient } from "../src/index.js";
import type { IspCartPurchaseRequest, IspCartReservation } from "../src/models.js";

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
  };
  const reservation: IspCartReservation = {
    order_id: orderId,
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

it.each([200, 202])("returns HTTP %i for shared and provider password resets", async (status) => {
  const endpointId = status === 202 ? "78b4ccde-49a7-4e1d-99ce-b56b875d8a11" : undefined;
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      const url = new URL(request.url);
      expect(request.method).toBe("POST");
      expect(url.pathname).toBe(`/api/v1/orders/${orderId}/proxy-password/reset`);
      expect(url.searchParams.get("endpoint_id")).toBe(endpointId ?? null);
      return Response.json({ success: true, message: "ok" }, { status });
    },
  });
  const response = await client.orders.resetProxyPasswordWithResponse({
    id: orderId,
    ...(endpointId ? { endpointId } : {}),
  });
  expect(response.statusCode).toBe(status);
  expect(response.data.success).toBe(true);
});
