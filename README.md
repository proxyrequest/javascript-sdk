# ProxyRequest TypeScript SDK

[![npm version](https://img.shields.io/npm/v/@proxyrequest/sdk.svg)](https://www.npmjs.com/package/@proxyrequest/sdk)
[![CI](https://github.com/proxyrequest/javascript-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/proxyrequest/javascript-sdk/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/node/v/@proxyrequest/sdk.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

The official TypeScript SDK for the [ProxyRequest public API](https://proxyrequest.com/docs/api/). It provides a typed, promise-based client for Node.js 22+ and modern browsers, with both ESM and CommonJS builds.

See [analytics formats and compatibility](docs/analytics.md) for Unix timestamps,
reporting windows, and feed identifiers.

## What is ProxyRequest?

[ProxyRequest](https://proxyrequest.com/) is the control plane for operating a white-label proxy platform. It connects the commercial and operational pieces that a proxy provider or reseller would otherwise have to build separately:

- customer and sub-user accounts;
- packages, traffic allocations, connection limits, and proxy credentials;
- invoices, payment links, coupons, rewards, and reseller workflows;
- residential and static ISP proxy inventory, targeting, routing, and sticky proxy credentials;
- usage accounting, analytics, operational visibility, and webhooks;
- dashboard, branding, API automation, and Telegram integration.

This SDK talks to the management API at `https://api.proxyrequest.com/api/v1`. It is not itself an HTTP/SOCKS proxy client. The credentials returned by the proxy generation endpoints are used separately by your application, browser, scraper, or other proxy-aware software.

Start with the [platform overview](https://proxyrequest.com/docs/), then see [API fundamentals](https://proxyrequest.com/docs/integration/api-fundamentals/) and the [API resource map](https://proxyrequest.com/docs/integration/api-resource-map/).

## Installation

```bash
npm install @proxyrequest/sdk
```

```bash
pnpm add @proxyrequest/sdk
```

```bash
yarn add @proxyrequest/sdk
```

## Quick start

```ts
import { ProxyRequestClient } from "@proxyrequest/sdk";

const client = ProxyRequestClient.withApiKey(process.env.PROXYREQUEST_API_KEY!);

const users = await client.users.list({ limit: 25, search: "customer@example.com" });
for (const user of users.results) {
  console.log(user.id, user.username);
}
```

CommonJS is supported as well:

```js
const { ProxyRequestClient } = require("@proxyrequest/sdk");
```

`Client` is exported as a shorter alias for `ProxyRequestClient`.

## Authentication

Static API keys are intended for trusted backend services:

```ts
const client = ProxyRequestClient.withApiKey(process.env.PROXYREQUEST_API_KEY!, {
  language: "en",
  timeoutMs: 15_000,
});
```

Dashboard access tokens use Bearer authentication:

```ts
const client = ProxyRequestClient.withBearerToken(accessToken);
```

Public login, signup, locations, and similar calls can use an anonymous client:

```ts
const client = ProxyRequestClient.anonymous();
```

Never embed a Static API key or webhook secret in frontend JavaScript. Browser support is intended for anonymous or appropriately scoped end-user token flows. See the service documentation on [authentication and API fundamentals](https://proxyrequest.com/docs/integration/api-fundamentals/).

## Resource API

The client exposes 124 supported operations through 20 resource groups. The
public schema also documents two disabled session management operations.

See [backend compatibility and MFA](docs/backend-compatibility.md) for the updated
login flow, variable response models, and migration notes.

```ts
client.apiKeys;
client.affiliates;
client.analytics;
client.authorization;
client.coupons;
client.invoices;
client.kyc;
client.locations;
client.news;
client.orders;
client.packages;
client.profile;
client.providers;
client.proxies;
client.rewards;
client.settings;
client.staticProxies;
client.telegram;
client.users;
client.webhooks;
```

Method and option names use idiomatic `camelCase`. Request and response bodies preserve the API's `snake_case` JSON fields, so the values you inspect are exactly the values sent over the wire.

### Create a managed user

```ts
const user = await client.users.create({
  body: {
    username: "customer_123",
    password: "a-long-random-password",
    is_reseller: false,
    is_top_level: false,
    package_id: "7ef79941-a099-4e4e-9282-a231bc683003",
  },
});
```

Read [users and data](https://proxyrequest.com/docs/integration/users-and-data/) for traditional and package-based account models.

### Add data to a user's order

```ts
await client.users.addData({
  id: user.id!,
  body: {
    package_id: "7ef79941-a099-4e4e-9282-a231bc683003",
    data: 10 * 1024 ** 3,
  },
});
```

### Create an invoice and payment link

```ts
const invoice = await client.invoices.create({
  body: {
    gateway: "stripe",
    package_id: "7ef79941-a099-4e4e-9282-a231bc683003",
    user_id: user.id,
    data: 10 * 1024 ** 3,
  },
});

const payment = await client.invoices.getPaymentLink({ id: invoice.id! });
console.log(payment.payment_url);
```

Invoice creation is the normal API workflow for selling packages or topping up a user. Review [reseller workflow](https://proxyrequest.com/docs/integration/reseller-workflow/) and [billing and growth](https://proxyrequest.com/docs/integration/billing-and-growth/) before implementing checkout.

### Generate proxy credentials

```ts
const generated = await client.proxies.generate({
  body: {
    package_id: "7ef79941-a099-4e4e-9282-a231bc683003",
    user_id: user.id,
    quantity: 5,
    targeting: { country: "US" },
  },
});

console.log(generated.proxies);
```

See [catalog and proxies](https://proxyrequest.com/docs/integration/catalog-and-proxies/) and the separate [proxy connection documentation](https://proxyrequest.com/docs/proxy/authentication/).

### Target a ZIP code

List ZIP codes for the package you will use for generation. Keep the postal
code as a string so leading zeros are preserved.

```ts
const packageId = "7ef79941-a099-4e4e-9282-a231bc683003";
const { results } = await client.locations.listZipcodes({
  packageId,
  countryCode: "us",
  code: "02108",
});
const id = results[0]?.id;
if (!id) throw new Error("ZIP code is unavailable for this package.");

const postal = await client.locations.getZipcode({ packageId, id });
const generated = await client.proxies.generate({
  body: {
    package_id: packageId,
    quantity: 5,
    targeting: { country: postal.country.code, zip: postal.code },
  },
});
```

### Reserve a mixed-term ISP cart

Group the items by rental term and reserve them in one request. Use
`reservation.orders` to show the terms, locations, quantities, and unit prices
in the order summary. Pass the top-level `order_id` to checkout or cancellation.

Set `independent_credentials` to `true` for a provisioned ISP package when
each proxy must support its own password reset. Checkout defaults to
`password_mode: "unique"` for these carts. Choose `"shared"` to give every
proxy the same initial password.

```ts
const reservation = await client.orders.reserveIspCart({
  body: {
    idempotency_key: crypto.randomUUID(),
    independent_credentials: true,
    groups: [
      { term_id: monthlyTermId, items: [{ quantity: 1, location: { country_code: "us" } }] },
      { term_id: weeklyTermId, items: [{ quantity: 2, location: { country_code: "de" } }] },
    ],
  },
});

const billing = { gateway: "manual" } as const;
const quote = await client.orders.quoteCheckout({ id: reservation.order_id, body: billing });
const invoice = await client.orders.checkout({
  id: reservation.order_id,
  idempotencyKey: crypto.randomUUID(),
  body: { ...billing, expected_total: quote.total, password_mode: "unique", status: "paid" },
});
```

Use `gateway: "manual"` and `status: "paid"` with administrator authorization
when payment has already been collected outside ProxyRequest. For renewals,
`quoteRenewal()` can also return the earliest and latest projected ISP expiry
in `extended_until` and `extended_until_latest` respectively.

### Supply ISP credentials from your backend

For an independent ISP reservation, check that the quote returns
`supports_explicit_credentials: true` before collecting payment if you require
custom logins. Use an administrator API key on your server. Supply credentials
only at paid manual checkout. Omitting them keeps automatic generation.

For example, replace the checkout call above with the following code after
confirming support and payment. Save the key and pairs securely before the
first attempt and reuse them unchanged on retries.

```ts
import { randomBytes } from "node:crypto";

const randomHex = () => randomBytes(12).toString("hex");
const credentials = reservation.orders.flatMap(({ items }) =>
  items.flatMap(({ quantity }) =>
    Array.from({ length: quantity }, () => ({ username: randomHex(), password: randomHex() })),
  ),
);
const idempotencyKey = crypto.randomUUID();
const invoice = await client.orders.checkout({
  id: reservation.order_id,
  idempotencyKey,
  body: { ...billing, expected_total: quote.total, password_mode: "unique", status: "paid", credentials },
});
```

Use one pair per IP in the order returned by the reservation. Both fields must
contain 24 lowercase hexadecimal characters. Usernames must be unique. Use a
different password per IP for `"unique"` or the same password for every IP
for `"shared"`.

To change only the password of an eligible endpoint, call
`client.orders.resetProxyPassword({ id: orderId, endpointId, idempotencyKey: resetKey, body: { password } })`
with a new idempotency key. Omit the body for an automatically generated password.
If the API queues the reset, check the endpoint’s `password_rotation_status`
before reading the new credentials.

## Automatic retries and optimistic concurrency

The SDK automatically protects supported writes during up to three total
attempts after a network failure, or after `409 Conflict` with a numeric
`Retry-After` of at most five seconds. Other HTTP errors are returned
immediately. This protection applies inside one running call. If the process
stops before saving the result, inspect the affected resource before submitting
another write:

```ts
const response = await client.invoices.createWithResponse({
  body: { gateway: "stripe", package_id: packageId },
});

console.log(response.data.id, response.etag);
```

Every generated method also has a `WithResponse` variant exposing `statusCode`,
`headers`, and `etag`.

Updates and deletes that declare `If-Match` accept the latest strong ETag:

```ts
await client.users.update({ id: userId, ifMatch: response.etag, body: changes });
```

A stale value raises `ApiError` with `kind === "precondition"` and the current
server ETag in `currentEtag`. The SDK deliberately does not cache ETags: callers
choose which representation is being updated.

## Pagination

List methods return the API page model. Use `client.paginate()` when you want a lazy async stream:

```ts
for await (const user of client.paginate(
  ({ limit, offset }) => client.users.list({ limit, offset, ordering: "-created" }),
  { limit: 100 },
)) {
  console.log(user.username);
}
```

The iterator follows `next`, rejects repeated pages, and stops after a configurable safety limit.

## Errors

Every non-2xx API response and transport failure is normalized as `ApiError`:

```ts
import { ApiError } from "@proxyrequest/sdk";

try {
  await client.users.get({ id: "missing-user-id" });
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.kind, error.statusCode, error.detail);
    console.error(error.fieldErrors, error.requestId, error.retryAfter);
  }
}
```

Kinds include `validation`, `authentication`, `permission`, `not_found`, `conflict`, `precondition`, `rate_limit`, `server`, `network`, and `unexpected`. Supported writes receive bounded automatic retries for transient failures; tokens are never refreshed automatically. See [common integration errors](https://proxyrequest.com/docs/integration/common-errors/).

## Per-request controls and custom Fetch

```ts
const controller = new AbortController();

await client.analytics.getOverall({
  start: "2026-08-01",
  end: "2026-08-31",
  request: {
    signal: controller.signal,
    timeoutMs: 30_000,
    headers: { "X-Correlation-ID": crypto.randomUUID() },
  },
});
```

Frameworks such as SvelteKit or test suites can inject their own Fetch implementation:

```ts
const client = ProxyRequestClient.withBearerToken(token, { fetch });
```

## Invoice PDFs

```ts
const download = await client.invoices.downloadPdf({ id: invoice.id! });

// Node.js
const { writeFile } = await import("node:fs/promises");
await writeFile(download.filename, download.content);

// Browser
const objectUrl = URL.createObjectURL(download.blob());
```

`FileDownload` is deliberately filesystem-independent. It exposes `content`, `filename`, `contentType`, `arrayBuffer()`, `blob()`, and `text()`.

## Webhooks

Always verify the exact raw request body before parsing JSON:

```ts
import { WebhookVerifier } from "@proxyrequest/sdk";

const event = await WebhookVerifier.decodeVerifiedJson(
  rawBody,
  request.headers.get("X-Signature") ?? "",
  process.env.PROXYREQUEST_WEBHOOK_SECRET!,
);
```

Deliveries use standard padded Base64 HMAC-SHA256 over the raw body, without a signed timestamp. Verification accepts only this current format. It authenticates the body, but does not prevent replay: deduplicate usage events in your application. These helpers require SDK 2.0.0 or newer; version 1.0.0 does not support the current delivery format. See the [webhook integration guide](https://proxyrequest.com/docs/integration/webhooks/) and [event reference](https://proxyrequest.com/docs/reference/webhook-events/).

## Raw requests

Use the escape hatch for a newly introduced endpoint that is not yet present in the generated resources:

```ts
const response = await client.request("POST", "/new-endpoint", {
  query: { preview: true },
  body: { example_field: "value" },
});
```

It reuses base URL, authentication, language, timeout, cancellation, and `ApiError` behavior.

## Types and generated code

All public OpenAPI model types are exported from both the package root and `@proxyrequest/sdk/models`:

```ts
import type { User, InvoiceCreateRequestRequest } from "@proxyrequest/sdk/models";
```

Advanced consumers can import raw schema types:

```ts
import type { paths, operations } from "@proxyrequest/sdk/openapi";
```

Generated files are committed for reproducible builds. Run `npm run generate` after replacing `openapi/openapi.yaml`; CI uses `npm run generate:check` to reject stale output.

## Development

```bash
npm ci
npm run generate:check
npm run lint
npm run typecheck
npm test
npm run build
npm run validate:package
npm run test:package
```

The repository also has a real Chromium smoke test via `npm run test:browser`.

## More documentation

- [Getting started](docs/getting-started.md)
- [Reseller workflow](docs/reseller-workflow.md)
- [Errors and pagination](docs/errors-and-pagination.md)
- [Webhook verification](docs/webhooks.md)
- [Release process](docs/releasing.md)
- [Full API reference](https://proxyrequest.com/docs/api/)
- [Platform changelog](https://proxyrequest.com/changelog/)

## License

[MIT](LICENSE)

## Per-call reseller impersonation

Pass `impersonateUserId` through a call's `request` controls. It applies to
that request only, so one client can make scoped and ordinary calls, including
concurrently.

```typescript
const child = await client.users.get({
  id: childId,
  request: { impersonateUserId: resellerId },
});
const admin = await client.users.get({ id: adminId });
```

The API key must have permission to impersonate the selected reseller.

## Reset remaining data (SDK 2.1.0+)

```typescript
const order = await client.users.resetData({
  id: userId,
  body: { package_id: packageId },
  idempotencyKey: resetOperationId,
});
```

Send only `package_id`, without `data`. A system administrator can reset any user; other accounts can reset only their direct children. The server atomically clears positive, zero, or negative remaining data for a finite package and returns the updated order. Unlimited packages are rejected. Root orders lose their remaining ledger balances; child orders lose their remaining quota without changing the parent pool. Usage history and invoices are preserved.

Persist one operation ID and reuse it when retrying the same reset, including after a process restart. This prevents a repeated request from clearing a later top-up. Use subtraction when an explicit amount should be removed from a child quota. The backend must support the reset endpoint before calling it.

Version 2.1 retains legacy user and invoice models from 2.0 for compatibility with older deployments. These compatibility types do not change the current public API contract.

## Provider data balances

Available since 4.1.0. Authenticate with a superuser JWT or an API key owned by an active superuser.

```ts
const page = await client.providers.listDataBalances({ limit: 20 });
for (const balance of page.results) {
  console.log(balance.provider_name, balance.remaining_bytes, balance.history);
}
```

Provider byte amounts are exact decimal **strings**, including history entries; calculated usage and remaining amounts can be `null`. The response includes observation and calculation times, freshness, errors, and recent checkpoint history. History is limited by the server's `PROVIDER_DATA_BALANCE_HISTORY_LIMIT` setting (default 10). Standard pagination applies to providers.

Country, region, and city methods also support `includeAsns`. Set it to `true` to populate nested ASN arrays; omitted or false uses the API's empty-array default.

`locations.listAsns({ packageId, includeGeo: true })` includes country, region, and city scopes in each ASN's `geo` list. Without `includeGeo`, `geo` is empty; `country_codes` still lists the available country codes.

## Local independent-customer traffic extension

See [independent customer traffic](docs/independent-customer-traffic.md) for the additive backend behavior of existing data methods. SDK 4.4.1 and later document this capability; it requires the corresponding PapaProxy API update.
