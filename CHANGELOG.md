# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## 4.7.0 (2026-12-14)

- Read `supports_explicit_credentials` on checkout quotes and supply one username and password per IP at administrator-authorized paid manual checkout for independent ISP reservations.
- Set an explicit password for a single eligible endpoint with `orders.resetProxyPassword()`. Existing calls without a body still request automatic generation.

## 4.6.0 (2026-12-10)

- Reserve ISP carts with independent credentials and read the reserved orders, locations, quantities, and unit prices. Choose unique or shared initial passwords at checkout.
- Record externally collected payments with administrator-authorized manual checkout and renewal, read projected ISP expiry in renewal quotes, and read the country on static connections.
- Protect password resets with an idempotency key and synchronize models and reference with the current public contract.

## 4.5.0 (2026-12-07)

- List and retrieve ZIP codes by package and pass a postal code string in proxy targeting, including codes with leading zeros.
- Add typed static proxy rental workflows, including mixed-term ISP cart reservations with idempotent retries, checkout, renewals, password rotation, and endpoint export.
- Synchronize the SDK and reference with the public API contract for 124 supported operations, including KYC and country-specific ISP pricing. Use a customer API deployment that supports the new operations. For deployments with a custom host, set `baseUrl` to the customer API URL, including `/api/v1`.

## 4.4.2 (2026-11-15)

- Correct the independent-customer traffic guide in the README: support was documented in SDK 4.4.1 and requires the corresponding PapaProxy API update.
- Consolidate the pending documentation branch with the latest SDK main, retaining per-request reseller impersonation and all existing request and response contracts.
- Synchronize package, client and generated reference version metadata for this patch release.


## 4.4.1 (2026-11-12)

- Document administrative traffic grants and debits for independent customers through the existing add/subtract methods. This capability requires the corresponding PapaProxy API update.
- Refresh the bundled contract documentation while preserving request fields, response types and existing method signatures.
- Synchronize the SDK version and User-Agent with this patch release.

## 4.4.0 (2026-10-08)

- Add optional `impersonateUserId` to request controls for every SDK operation. It sets `X-Impersonate-User` for that request only, so concurrent ordinary and impersonated calls can share one client.
- Reject blank IDs before sending a request, and document the per-call usage pattern. Existing requests keep their behavior.
- Keep the exported `SDK_VERSION` aligned with the npm package version.

## 4.3.0 (2026-10-07)

- Add `includeGeo` to `locations.listAsns()`. Set it to `true` to request country, region, and city scopes in each ASN's `geo` list; the API returns an empty list by default.
- Expose the always-present `country_codes` summary on `LocationASNRecord`.
- Regenerate the SDK and reference from the latest public API contract while preserving existing arguments.

## 4.2.1 (2026-10-05)

- Allow an explicit zero invoice total for free product purchases; setting any explicit total requires superuser authorization.
- Restore PostgreSQL integer bounds and int64 formats in the bundled OpenAPI contract and regenerate the SDK.

## 4.2.0 (2026-10-05)

- Add the optional priceTotal invoice creation field.
- Regenerate the TypeScript SDK from the current public API contract.

## 4.1.0 (2026-09-25)

- Add provider data balances with typed pagination, byte strings, calculation status, and checkpoint history. Access requires a superuser JWT or a superuser-owned API key.
- Add optional `include_asns` to country, region, and city methods. Request `true` to include nested ASNs; the current API returns empty nested ASN arrays by default.
- Preserve existing public methods and argument compatibility, and regenerate SDK reference documentation from the latest public API contract.

## [4.0.0] - 2026-09-22

- **Breaking:** replace generic nested response objects with the concrete public models used by the API contract.
- Type order packages as `PackageShort`, order ledgers as `DataLedger[]`, coupon packages and stats as `PackageShort[]` and `CouponStats`, and user coupons and currency as `CouponShort[]` and `UserCurrency`.
- Regenerate the SDK Reference from backend contract commit `a2d7245`, including expandable nested model fields.
- Start the synchronized JavaScript, Python, and PHP SDK release train at version 4.0.0.

## [3.0.1] - 2026-09-21

- Bundle openapi-fetch to fix client construction in CommonJS builds.
- Verify actual feed requests and exact IDs in installed ESM and CommonJS packages.
- Supersede the GitHub-only 3.0.0 build; npm publication of 3.0.0 was blocked by registry authorization.

## [3.0.0] - 2026-09-21

- Keep the exported `SDK_VERSION` synchronized with the package version and verify it in the package smoke test.

- Synchronize the public OpenAPI contract from backend commit `2c4505a`.
- Accept Unix seconds and all documented date strings while preserving existing date inputs.
- Keep the legacy logs hostname argument and existing response contracts.
- Cover feed/domains pagination, nullable feed timestamps, and UInt64 IDs with regression tests.
- **Breaking:** return every feed ID as an exact decimal string; see [migration notes](docs/analytics.md).

## [2.1.0] - 2026-09-17

- Add atomic per-package data reset with typed requests, response metadata, and idempotent retries.
- Refresh the public API contract and document root balances versus child allocations.

## [2.0.0] - 2026-09-16

### Changed

- Replace the incorrect webhook verifier with the actual `X-Signature`
  Base64 HMAC-SHA256 format over exact raw bytes.

- Regenerated from the public backend contract (81 operations, 130 schemas).
- Added the optional `pending`/`paid` status to invoice creation requests.
- Removed the disabled sessions-management resource; 79 supported operations remain.
- Corrected OTP login unions, MFA request bodies, payment fields, nullable invoices,
  and configuration-dependent user/invoice responses.
- Replaced fixed contract-size gates with operation-ID and coverage validation.
- Added backend-serializer fixtures and compatibility regression tests.

### Added

- Automatic and explicit idempotency keys with bounded ambiguous-outcome retries.
- Response metadata variants and explicit ETag/`If-Match` optimistic concurrency support.

## [1.0.0] - 2026-08-21

### Added

- Initial official TypeScript SDK for all 82 ProxyRequest API operations and 127 schemas.
- Universal Fetch transport for Node.js 22+ and modern browsers.
- ESM and CommonJS builds with declaration and source maps.
- Static, Bearer, anonymous, and explicit Telegram service authentication.
- Normalized errors, lazy pagination, invoice downloads, raw requests, and webhook verification.
- Reproducible OpenAPI generation, package validation, Node/browser tests, CI, and npm provenance workflow.

[Unreleased]: https://github.com/proxyrequest/javascript-sdk/compare/v4.0.0...HEAD
[4.0.0]: https://github.com/proxyrequest/javascript-sdk/compare/v3.0.1...v4.0.0
[3.0.1]: https://github.com/proxyrequest/javascript-sdk/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/proxyrequest/javascript-sdk/compare/v2.1.0...v3.0.0
[2.1.0]: https://github.com/proxyrequest/javascript-sdk/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/proxyrequest/javascript-sdk/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/proxyrequest/javascript-sdk/releases/tag/v1.0.0
