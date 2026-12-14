/** This file is generated from openapi/openapi.yaml. Do not edit manually. */

import type { FileDownload } from "../files.js";
import type {
  ApiResponse,
  OperationBody,
  OperationParameter,
  OperationResult,
  RequestControls,
  ResourceClient,
} from "../internal.js";
import type { operations } from "./schema.js";

export interface KYCGetStatusOptions {
  acceptLanguage?: OperationParameter<operations["kyc_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type KYCGetStatusResponse = OperationResult<operations["kyc_retrieve"]>;

export interface KYCCreateSessionOptions {
  idempotencyKey: OperationParameter<
    operations["kyc_sessions_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["kyc_sessions_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["kyc_sessions_create"]>;
  request?: RequestControls;
}

export type KYCCreateSessionResponse = OperationResult<operations["kyc_sessions_create"]>;

export class KYCResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Read identity verification status */
  async getStatus(options: KYCGetStatusOptions = {}): Promise<KYCGetStatusResponse> {
    return (await this.getStatusWithResponse(options)).data;
  }

  /** Read identity verification status; include response metadata. */
  async getStatusWithResponse(
    options: KYCGetStatusOptions = {},
  ): Promise<ApiResponse<KYCGetStatusResponse>> {
    return this.#client._callWithResponse<KYCGetStatusResponse>(
      {
        operationId: "kyc_retrieve",
        method: "GET",
        path: "/kyc/",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Start identity verification */
  async createSession(options: KYCCreateSessionOptions): Promise<KYCCreateSessionResponse> {
    return (await this.createSessionWithResponse(options)).data;
  }

  /** Start identity verification; include response metadata. */
  async createSessionWithResponse(
    options: KYCCreateSessionOptions,
  ): Promise<ApiResponse<KYCCreateSessionResponse>> {
    return this.#client._callWithResponse<KYCCreateSessionResponse>(
      {
        operationId: "kyc_sessions_create",
        method: "POST",
        path: "/kyc/sessions/",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface StaticProxiesListCatalogOptions {
  limit?: OperationParameter<operations["static_catalog_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["static_catalog_retrieve"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["static_catalog_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesListCatalogResponse = OperationResult<
  operations["static_catalog_retrieve"]
>;

export interface StaticProxiesListEndpointsOptions {
  limit?: OperationParameter<operations["static_endpoints_list"], "query", "limit">;
  offset?: OperationParameter<operations["static_endpoints_list"], "query", "offset">;
  orderId?: OperationParameter<operations["static_endpoints_list"], "query", "order_id">;
  acceptLanguage?: OperationParameter<
    operations["static_endpoints_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesListEndpointsResponse = OperationResult<
  operations["static_endpoints_list"]
>;

export interface StaticProxiesGetEndpointOptions {
  id: OperationParameter<operations["static_endpoints_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_endpoints_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesGetEndpointResponse = OperationResult<
  operations["static_endpoints_retrieve"]
>;

export interface StaticProxiesUpdateEndpointOptions {
  id: OperationParameter<operations["static_endpoints_partial_update"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_endpoints_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["static_endpoints_partial_update"]>;
  request?: RequestControls;
}

export type StaticProxiesUpdateEndpointResponse = OperationResult<
  operations["static_endpoints_partial_update"]
>;

export interface StaticProxiesGetThroughputOptions {
  id: OperationParameter<operations["static_endpoints_throughput_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_endpoints_throughput_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesGetThroughputResponse = OperationResult<
  operations["static_endpoints_throughput_retrieve"]
>;

export interface StaticProxiesExportUrlsOptions {
  orderId?: OperationParameter<operations["static_export_retrieve"], "query", "order_id">;
  protocol?: OperationParameter<operations["static_export_retrieve"], "query", "protocol">;
  acceptLanguage?: OperationParameter<
    operations["static_export_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesExportUrlsResponse = OperationResult<operations["static_export_retrieve"]>;

export interface StaticProxiesListIntegrationKeysOptions {
  acceptLanguage?: OperationParameter<
    operations["static_integration_keys_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesListIntegrationKeysResponse = OperationResult<
  operations["static_integration_keys_list"]
>;

export interface StaticProxiesCreateIntegrationKeyOptions {
  acceptLanguage?: OperationParameter<
    operations["static_integration_keys_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["static_integration_keys_create"]>;
  request?: RequestControls;
}

export type StaticProxiesCreateIntegrationKeyResponse = OperationResult<
  operations["static_integration_keys_create"]
>;

export interface StaticProxiesRevokeIntegrationKeyOptions {
  id: OperationParameter<operations["static_integration_keys_destroy"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_integration_keys_destroy"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesRevokeIntegrationKeyResponse = OperationResult<
  operations["static_integration_keys_destroy"]
>;

export interface StaticProxiesReserveOptions {
  idempotencyKey?: OperationParameter<
    operations["static_purchases_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["static_purchases_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["static_purchases_create"]>;
  request?: RequestControls;
}

export type StaticProxiesReserveResponse = OperationResult<operations["static_purchases_create"]>;

export interface StaticProxiesListPurchasesOptions {
  limit?: OperationParameter<operations["static_purchases_list"], "query", "limit">;
  offset?: OperationParameter<operations["static_purchases_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["static_purchases_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesListPurchasesResponse = OperationResult<
  operations["static_purchases_list"]
>;

export interface StaticProxiesGetPurchaseOptions {
  id: OperationParameter<operations["static_purchases_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_purchases_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesGetPurchaseResponse = OperationResult<
  operations["static_purchases_retrieve"]
>;

export interface StaticProxiesCheckoutOptions {
  idempotencyKey?: OperationParameter<
    operations["static_purchases_checkout_create"],
    "header",
    "Idempotency-Key"
  >;
  id: OperationParameter<operations["static_purchases_checkout_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["static_purchases_checkout_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["static_purchases_checkout_create"]>;
  request?: RequestControls;
}

export type StaticProxiesCheckoutResponse = OperationResult<
  operations["static_purchases_checkout_create"]
>;

export interface StaticProxiesQuoteOfferOptions {
  offerId: OperationParameter<operations["static_quotes_retrieve"], "path", "offer_id">;
  acceptLanguage?: OperationParameter<
    operations["static_quotes_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type StaticProxiesQuoteOfferResponse = OperationResult<operations["static_quotes_retrieve"]>;

export class StaticProxiesResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List static rental offers */
  async listCatalog(
    options: StaticProxiesListCatalogOptions = {},
  ): Promise<StaticProxiesListCatalogResponse> {
    return (await this.listCatalogWithResponse(options)).data;
  }

  /** List static rental offers; include response metadata. */
  async listCatalogWithResponse(
    options: StaticProxiesListCatalogOptions = {},
  ): Promise<ApiResponse<StaticProxiesListCatalogResponse>> {
    return this.#client._callWithResponse<StaticProxiesListCatalogResponse>(
      {
        operationId: "static_catalog_retrieve",
        method: "GET",
        path: "/static/catalog",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List rented addresses */
  async listEndpoints(
    options: StaticProxiesListEndpointsOptions = {},
  ): Promise<StaticProxiesListEndpointsResponse> {
    return (await this.listEndpointsWithResponse(options)).data;
  }

  /** List rented addresses; include response metadata. */
  async listEndpointsWithResponse(
    options: StaticProxiesListEndpointsOptions = {},
  ): Promise<ApiResponse<StaticProxiesListEndpointsResponse>> {
    return this.#client._callWithResponse<StaticProxiesListEndpointsResponse>(
      {
        operationId: "static_endpoints_list",
        method: "GET",
        path: "/static/endpoints",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
          order_id: options.orderId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read a rented address */
  async getEndpoint(
    options: StaticProxiesGetEndpointOptions,
  ): Promise<StaticProxiesGetEndpointResponse> {
    return (await this.getEndpointWithResponse(options)).data;
  }

  /** Read a rented address; include response metadata. */
  async getEndpointWithResponse(
    options: StaticProxiesGetEndpointOptions,
  ): Promise<ApiResponse<StaticProxiesGetEndpointResponse>> {
    return this.#client._callWithResponse<StaticProxiesGetEndpointResponse>(
      {
        operationId: "static_endpoints_retrieve",
        method: "GET",
        path: "/static/endpoints/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update rental access */
  async updateEndpoint(
    options: StaticProxiesUpdateEndpointOptions,
  ): Promise<StaticProxiesUpdateEndpointResponse> {
    return (await this.updateEndpointWithResponse(options)).data;
  }

  /** Update rental access; include response metadata. */
  async updateEndpointWithResponse(
    options: StaticProxiesUpdateEndpointOptions,
  ): Promise<ApiResponse<StaticProxiesUpdateEndpointResponse>> {
    return this.#client._callWithResponse<StaticProxiesUpdateEndpointResponse>(
      {
        operationId: "static_endpoints_partial_update",
        method: "PATCH",
        path: "/static/endpoints/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read current rental speed */
  async getThroughput(
    options: StaticProxiesGetThroughputOptions,
  ): Promise<StaticProxiesGetThroughputResponse> {
    return (await this.getThroughputWithResponse(options)).data;
  }

  /** Read current rental speed; include response metadata. */
  async getThroughputWithResponse(
    options: StaticProxiesGetThroughputOptions,
  ): Promise<ApiResponse<StaticProxiesGetThroughputResponse>> {
    return this.#client._callWithResponse<StaticProxiesGetThroughputResponse>(
      {
        operationId: "static_endpoints_throughput_retrieve",
        method: "GET",
        path: "/static/endpoints/{id}/throughput",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Export proxy connection URLs */
  async exportUrls(
    options: StaticProxiesExportUrlsOptions = {},
  ): Promise<StaticProxiesExportUrlsResponse> {
    return (await this.exportUrlsWithResponse(options)).data;
  }

  /** Export proxy connection URLs; include response metadata. */
  async exportUrlsWithResponse(
    options: StaticProxiesExportUrlsOptions = {},
  ): Promise<ApiResponse<StaticProxiesExportUrlsResponse>> {
    return this.#client._callWithResponse<StaticProxiesExportUrlsResponse>(
      {
        operationId: "static_export_retrieve",
        method: "GET",
        path: "/static/export",
      },
      {
        query: {
          order_id: options.orderId,
          protocol: options.protocol,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List static proxy integration keys */
  async listIntegrationKeys(
    options: StaticProxiesListIntegrationKeysOptions = {},
  ): Promise<StaticProxiesListIntegrationKeysResponse> {
    return (await this.listIntegrationKeysWithResponse(options)).data;
  }

  /** List static proxy integration keys; include response metadata. */
  async listIntegrationKeysWithResponse(
    options: StaticProxiesListIntegrationKeysOptions = {},
  ): Promise<ApiResponse<StaticProxiesListIntegrationKeysResponse>> {
    return this.#client._callWithResponse<StaticProxiesListIntegrationKeysResponse>(
      {
        operationId: "static_integration_keys_list",
        method: "GET",
        path: "/static/integration-keys",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a static proxy integration key */
  async createIntegrationKey(
    options: StaticProxiesCreateIntegrationKeyOptions,
  ): Promise<StaticProxiesCreateIntegrationKeyResponse> {
    return (await this.createIntegrationKeyWithResponse(options)).data;
  }

  /** Create a static proxy integration key; include response metadata. */
  async createIntegrationKeyWithResponse(
    options: StaticProxiesCreateIntegrationKeyOptions,
  ): Promise<ApiResponse<StaticProxiesCreateIntegrationKeyResponse>> {
    return this.#client._callWithResponse<StaticProxiesCreateIntegrationKeyResponse>(
      {
        operationId: "static_integration_keys_create",
        method: "POST",
        path: "/static/integration-keys",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Revoke a static proxy integration key */
  async revokeIntegrationKey(
    options: StaticProxiesRevokeIntegrationKeyOptions,
  ): Promise<StaticProxiesRevokeIntegrationKeyResponse> {
    return (await this.revokeIntegrationKeyWithResponse(options)).data;
  }

  /** Revoke a static proxy integration key; include response metadata. */
  async revokeIntegrationKeyWithResponse(
    options: StaticProxiesRevokeIntegrationKeyOptions,
  ): Promise<ApiResponse<StaticProxiesRevokeIntegrationKeyResponse>> {
    return this.#client._callWithResponse<StaticProxiesRevokeIntegrationKeyResponse>(
      {
        operationId: "static_integration_keys_destroy",
        method: "DELETE",
        path: "/static/integration-keys/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Reserve a new Order */
  async reserve(options: StaticProxiesReserveOptions = {}): Promise<StaticProxiesReserveResponse> {
    return (await this.reserveWithResponse(options)).data;
  }

  /** Reserve a new Order; include response metadata. */
  async reserveWithResponse(
    options: StaticProxiesReserveOptions = {},
  ): Promise<ApiResponse<StaticProxiesReserveResponse>> {
    return this.#client._callWithResponse<StaticProxiesReserveResponse>(
      {
        operationId: "static_purchases_create",
        method: "POST",
        path: "/static/purchases",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List static rental purchases */
  async listPurchases(
    options: StaticProxiesListPurchasesOptions = {},
  ): Promise<StaticProxiesListPurchasesResponse> {
    return (await this.listPurchasesWithResponse(options)).data;
  }

  /** List static rental purchases; include response metadata. */
  async listPurchasesWithResponse(
    options: StaticProxiesListPurchasesOptions = {},
  ): Promise<ApiResponse<StaticProxiesListPurchasesResponse>> {
    return this.#client._callWithResponse<StaticProxiesListPurchasesResponse>(
      {
        operationId: "static_purchases_list",
        method: "GET",
        path: "/static/purchases",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read a rental purchase */
  async getPurchase(
    options: StaticProxiesGetPurchaseOptions,
  ): Promise<StaticProxiesGetPurchaseResponse> {
    return (await this.getPurchaseWithResponse(options)).data;
  }

  /** Read a rental purchase; include response metadata. */
  async getPurchaseWithResponse(
    options: StaticProxiesGetPurchaseOptions,
  ): Promise<ApiResponse<StaticProxiesGetPurchaseResponse>> {
    return this.#client._callWithResponse<StaticProxiesGetPurchaseResponse>(
      {
        operationId: "static_purchases_retrieve",
        method: "GET",
        path: "/static/purchases/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Check out a rental reservation */
  async checkout(options: StaticProxiesCheckoutOptions): Promise<StaticProxiesCheckoutResponse> {
    return (await this.checkoutWithResponse(options)).data;
  }

  /** Check out a rental reservation; include response metadata. */
  async checkoutWithResponse(
    options: StaticProxiesCheckoutOptions,
  ): Promise<ApiResponse<StaticProxiesCheckoutResponse>> {
    return this.#client._callWithResponse<StaticProxiesCheckoutResponse>(
      {
        operationId: "static_purchases_checkout_create",
        method: "POST",
        path: "/static/purchases/{id}/checkout",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Quote an address bundle */
  async quoteOffer(
    options: StaticProxiesQuoteOfferOptions,
  ): Promise<StaticProxiesQuoteOfferResponse> {
    return (await this.quoteOfferWithResponse(options)).data;
  }

  /** Quote an address bundle; include response metadata. */
  async quoteOfferWithResponse(
    options: StaticProxiesQuoteOfferOptions,
  ): Promise<ApiResponse<StaticProxiesQuoteOfferResponse>> {
    return this.#client._callWithResponse<StaticProxiesQuoteOfferResponse>(
      {
        operationId: "static_quotes_retrieve",
        method: "GET",
        path: "/static/quotes/{offer_id}",
      },
      {
        path: {
          offer_id: options.offerId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface APIKeysListOptions {
  limit?: OperationParameter<operations["api_keys_list"], "query", "limit">;
  offset?: OperationParameter<operations["api_keys_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<operations["api_keys_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type APIKeysListResponse = OperationResult<operations["api_keys_list"]>;

export interface APIKeysCreateOptions {
  acceptLanguage?: OperationParameter<operations["api_keys_create"], "header", "Accept-Language">;
  body?: OperationBody<operations["api_keys_create"]>;
  request?: RequestControls;
}

export type APIKeysCreateResponse = OperationResult<operations["api_keys_create"]>;

export interface APIKeysDeleteOptions {
  id: OperationParameter<operations["api_keys_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["api_keys_destroy"], "header", "Idempotency-Key">;
  acceptLanguage?: OperationParameter<operations["api_keys_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type APIKeysDeleteResponse = OperationResult<operations["api_keys_destroy"]>;

export class APIKeysResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List API keys */
  async list(options: APIKeysListOptions = {}): Promise<APIKeysListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List API keys; include response metadata. */
  async listWithResponse(
    options: APIKeysListOptions = {},
  ): Promise<ApiResponse<APIKeysListResponse>> {
    return this.#client._callWithResponse<APIKeysListResponse>(
      {
        operationId: "api_keys_list",
        method: "GET",
        path: "/api-keys",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create an API key */
  async create(options: APIKeysCreateOptions = {}): Promise<APIKeysCreateResponse> {
    return (await this.createWithResponse(options)).data;
  }

  /** Create an API key; include response metadata. */
  async createWithResponse(
    options: APIKeysCreateOptions = {},
  ): Promise<ApiResponse<APIKeysCreateResponse>> {
    return this.#client._callWithResponse<APIKeysCreateResponse>(
      {
        operationId: "api_keys_create",
        method: "POST",
        path: "/api-keys",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Revoke an API key */
  async delete(options: APIKeysDeleteOptions): Promise<APIKeysDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Revoke an API key; include response metadata. */
  async deleteWithResponse(
    options: APIKeysDeleteOptions,
  ): Promise<ApiResponse<APIKeysDeleteResponse>> {
    return this.#client._callWithResponse<APIKeysDeleteResponse>(
      {
        operationId: "api_keys_destroy",
        method: "DELETE",
        path: "/api-keys/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface AffiliatesListOptions {
  limit?: OperationParameter<operations["affiliates_list"], "query", "limit">;
  offset?: OperationParameter<operations["affiliates_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<operations["affiliates_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type AffiliatesListResponse = OperationResult<operations["affiliates_list"]>;

export interface AffiliatesListRewardsOptions {
  limit?: OperationParameter<operations["affiliates_rewards_list"], "query", "limit">;
  offset?: OperationParameter<operations["affiliates_rewards_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["affiliates_rewards_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AffiliatesListRewardsResponse = OperationResult<operations["affiliates_rewards_list"]>;

export interface AffiliatesGetRewardsOverallOptions {
  acceptLanguage?: OperationParameter<
    operations["affiliates_rewards_overall_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AffiliatesGetRewardsOverallResponse = OperationResult<
  operations["affiliates_rewards_overall_retrieve"]
>;

export class AffiliatesResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List referred customers */
  async list(options: AffiliatesListOptions = {}): Promise<AffiliatesListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List referred customers; include response metadata. */
  async listWithResponse(
    options: AffiliatesListOptions = {},
  ): Promise<ApiResponse<AffiliatesListResponse>> {
    return this.#client._callWithResponse<AffiliatesListResponse>(
      {
        operationId: "affiliates_list",
        method: "GET",
        path: "/affiliates",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List affiliate reward entries */
  async listRewards(
    options: AffiliatesListRewardsOptions = {},
  ): Promise<AffiliatesListRewardsResponse> {
    return (await this.listRewardsWithResponse(options)).data;
  }

  /** List affiliate reward entries; include response metadata. */
  async listRewardsWithResponse(
    options: AffiliatesListRewardsOptions = {},
  ): Promise<ApiResponse<AffiliatesListRewardsResponse>> {
    return this.#client._callWithResponse<AffiliatesListRewardsResponse>(
      {
        operationId: "affiliates_rewards_list",
        method: "GET",
        path: "/affiliates/rewards",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get affiliate earnings over time */
  async getRewardsOverall(
    options: AffiliatesGetRewardsOverallOptions = {},
  ): Promise<AffiliatesGetRewardsOverallResponse> {
    return (await this.getRewardsOverallWithResponse(options)).data;
  }

  /** Get affiliate earnings over time; include response metadata. */
  async getRewardsOverallWithResponse(
    options: AffiliatesGetRewardsOverallOptions = {},
  ): Promise<ApiResponse<AffiliatesGetRewardsOverallResponse>> {
    return this.#client._callWithResponse<AffiliatesGetRewardsOverallResponse>(
      {
        operationId: "affiliates_rewards_overall_retrieve",
        method: "GET",
        path: "/affiliates/rewards/overall",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface AnalyticsGetTransactionsOptions {
  end?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "end">;
  id: OperationParameter<operations["analytics_transactions_retrieve"], "path", "id">;
  limit?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "offset">;
  recipientId?: OperationParameter<
    operations["analytics_transactions_retrieve"],
    "query",
    "recipient_id"
  >;
  senderId?: OperationParameter<
    operations["analytics_transactions_retrieve"],
    "query",
    "sender_id"
  >;
  start?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "start">;
  timezone?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "timezone">;
  type?: OperationParameter<operations["analytics_transactions_retrieve"], "query", "type">;
  acceptLanguage?: OperationParameter<
    operations["analytics_transactions_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AnalyticsGetTransactionsResponse = OperationResult<
  operations["analytics_transactions_retrieve"]
>;

export interface AnalyticsGetConnectionsOptions {
  limit?: OperationParameter<operations["analytics_connections_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_connections_retrieve"], "query", "offset">;
  packageId?: OperationParameter<
    operations["analytics_connections_retrieve"],
    "query",
    "package_id"
  >;
  userId?: OperationParameter<operations["analytics_connections_retrieve"], "query", "user_id">;
  acceptLanguage?: OperationParameter<
    operations["analytics_connections_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AnalyticsGetConnectionsResponse = OperationResult<
  operations["analytics_connections_retrieve"]
>;

export interface AnalyticsListDomainsOptions {
  end?: OperationParameter<operations["analytics_domains_retrieve"], "query", "end">;
  hostname?: OperationParameter<operations["analytics_domains_retrieve"], "query", "hostname">;
  includeSubUsers?: OperationParameter<
    operations["analytics_domains_retrieve"],
    "query",
    "include_sub_users"
  >;
  ledgerId?: OperationParameter<operations["analytics_domains_retrieve"], "query", "ledger_id">;
  limit?: OperationParameter<operations["analytics_domains_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_domains_retrieve"], "query", "offset">;
  ordering?: OperationParameter<operations["analytics_domains_retrieve"], "query", "ordering">;
  packageId?: OperationParameter<operations["analytics_domains_retrieve"], "query", "package_id">;
  search?: OperationParameter<operations["analytics_domains_retrieve"], "query", "search">;
  start?: OperationParameter<operations["analytics_domains_retrieve"], "query", "start">;
  timezone?: OperationParameter<operations["analytics_domains_retrieve"], "query", "timezone">;
  userId?: OperationParameter<operations["analytics_domains_retrieve"], "query", "user_id">;
  acceptLanguage?: OperationParameter<
    operations["analytics_domains_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AnalyticsListDomainsResponse = OperationResult<
  operations["analytics_domains_retrieve"]
>;

export interface AnalyticsListFeedOptions {
  city?: OperationParameter<operations["analytics_feed_retrieve"], "query", "city">;
  country?: OperationParameter<operations["analytics_feed_retrieve"], "query", "country">;
  end?: OperationParameter<operations["analytics_feed_retrieve"], "query", "end">;
  hostname?: OperationParameter<operations["analytics_feed_retrieve"], "query", "hostname">;
  ledgerId?: OperationParameter<operations["analytics_feed_retrieve"], "query", "ledger_id">;
  limit?: OperationParameter<operations["analytics_feed_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_feed_retrieve"], "query", "offset">;
  packageId?: OperationParameter<operations["analytics_feed_retrieve"], "query", "package_id">;
  protocol?: OperationParameter<operations["analytics_feed_retrieve"], "query", "protocol">;
  region?: OperationParameter<operations["analytics_feed_retrieve"], "query", "region">;
  search?: OperationParameter<operations["analytics_feed_retrieve"], "query", "search">;
  start?: OperationParameter<operations["analytics_feed_retrieve"], "query", "start">;
  timezone?: OperationParameter<operations["analytics_feed_retrieve"], "query", "timezone">;
  userId?: OperationParameter<operations["analytics_feed_retrieve"], "query", "user_id">;
  acceptLanguage?: OperationParameter<
    operations["analytics_feed_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AnalyticsListFeedResponse = OperationResult<operations["analytics_feed_retrieve"]>;

export interface AnalyticsListLogsOptions {
  acceptLanguage?: OperationParameter<
    operations["analytics_logs_retrieve"],
    "header",
    "Accept-Language"
  >;
  city?: OperationParameter<operations["analytics_logs_retrieve"], "query", "city">;
  country?: OperationParameter<operations["analytics_logs_retrieve"], "query", "country">;
  end?: OperationParameter<operations["analytics_logs_retrieve"], "query", "end">;
  errorCode?: OperationParameter<operations["analytics_logs_retrieve"], "query", "error_code">;
  hostname?: OperationParameter<operations["analytics_logs_retrieve"], "query", "hostname">;
  ledgerId?: OperationParameter<operations["analytics_logs_retrieve"], "query", "ledger_id">;
  limit?: OperationParameter<operations["analytics_logs_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_logs_retrieve"], "query", "offset">;
  packageId?: OperationParameter<operations["analytics_logs_retrieve"], "query", "package_id">;
  protocol?: OperationParameter<operations["analytics_logs_retrieve"], "query", "protocol">;
  region?: OperationParameter<operations["analytics_logs_retrieve"], "query", "region">;
  start?: OperationParameter<operations["analytics_logs_retrieve"], "query", "start">;
  timezone?: OperationParameter<operations["analytics_logs_retrieve"], "query", "timezone">;
  userId?: OperationParameter<operations["analytics_logs_retrieve"], "query", "user_id">;
  request?: RequestControls;
}

export type AnalyticsListLogsResponse = OperationResult<operations["analytics_logs_retrieve"]>;

export interface AnalyticsGetOverallOptions {
  end?: OperationParameter<operations["analytics_overall_retrieve"], "query", "end">;
  includeSubUsers?: OperationParameter<
    operations["analytics_overall_retrieve"],
    "query",
    "include_sub_users"
  >;
  limit?: OperationParameter<operations["analytics_overall_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["analytics_overall_retrieve"], "query", "offset">;
  packageId?: OperationParameter<operations["analytics_overall_retrieve"], "query", "package_id">;
  start?: OperationParameter<operations["analytics_overall_retrieve"], "query", "start">;
  timezone?: OperationParameter<operations["analytics_overall_retrieve"], "query", "timezone">;
  userId?: OperationParameter<operations["analytics_overall_retrieve"], "query", "user_id">;
  acceptLanguage?: OperationParameter<
    operations["analytics_overall_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type AnalyticsGetOverallResponse = OperationResult<operations["analytics_overall_retrieve"]>;

export class AnalyticsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List data transactions */
  async getTransactions(
    options: AnalyticsGetTransactionsOptions,
  ): Promise<AnalyticsGetTransactionsResponse> {
    return (await this.getTransactionsWithResponse(options)).data;
  }

  /** List data transactions; include response metadata. */
  async getTransactionsWithResponse(
    options: AnalyticsGetTransactionsOptions,
  ): Promise<ApiResponse<AnalyticsGetTransactionsResponse>> {
    return this.#client._callWithResponse<AnalyticsGetTransactionsResponse>(
      {
        operationId: "analytics_transactions_retrieve",
        method: "GET",
        path: "/analytics/{id}/transactions",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          end: options.end,
          limit: options.limit,
          offset: options.offset,
          recipient_id: options.recipientId,
          sender_id: options.senderId,
          start: options.start,
          timezone: options.timezone,
          type: options.type,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List active proxy connections */
  async getConnections(
    options: AnalyticsGetConnectionsOptions = {},
  ): Promise<AnalyticsGetConnectionsResponse> {
    return (await this.getConnectionsWithResponse(options)).data;
  }

  /** List active proxy connections; include response metadata. */
  async getConnectionsWithResponse(
    options: AnalyticsGetConnectionsOptions = {},
  ): Promise<ApiResponse<AnalyticsGetConnectionsResponse>> {
    return this.#client._callWithResponse<AnalyticsGetConnectionsResponse>(
      {
        operationId: "analytics_connections_retrieve",
        method: "GET",
        path: "/analytics/connections",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
          package_id: options.packageId,
          user_id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List top destination domains */
  async listDomains(
    options: AnalyticsListDomainsOptions = {},
  ): Promise<AnalyticsListDomainsResponse> {
    return (await this.listDomainsWithResponse(options)).data;
  }

  /** List top destination domains; include response metadata. */
  async listDomainsWithResponse(
    options: AnalyticsListDomainsOptions = {},
  ): Promise<ApiResponse<AnalyticsListDomainsResponse>> {
    return this.#client._callWithResponse<AnalyticsListDomainsResponse>(
      {
        operationId: "analytics_domains_retrieve",
        method: "GET",
        path: "/analytics/domains",
      },
      {
        query: {
          end: options.end,
          hostname: options.hostname,
          include_sub_users: options.includeSubUsers,
          ledger_id: options.ledgerId,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
          start: options.start,
          timezone: options.timezone,
          user_id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List proxy request activity */
  async listFeed(options: AnalyticsListFeedOptions = {}): Promise<AnalyticsListFeedResponse> {
    return (await this.listFeedWithResponse(options)).data;
  }

  /** List proxy request activity; include response metadata. */
  async listFeedWithResponse(
    options: AnalyticsListFeedOptions = {},
  ): Promise<ApiResponse<AnalyticsListFeedResponse>> {
    return this.#client._callWithResponse<AnalyticsListFeedResponse>(
      {
        operationId: "analytics_feed_retrieve",
        method: "GET",
        path: "/analytics/feed",
      },
      {
        query: {
          city: options.city,
          country: options.country,
          end: options.end,
          hostname: options.hostname,
          ledger_id: options.ledgerId,
          limit: options.limit,
          offset: options.offset,
          package_id: options.packageId,
          protocol: options.protocol,
          region: options.region,
          search: options.search,
          start: options.start,
          timezone: options.timezone,
          user_id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List proxy error logs */
  async listLogs(options: AnalyticsListLogsOptions = {}): Promise<AnalyticsListLogsResponse> {
    return (await this.listLogsWithResponse(options)).data;
  }

  /** List proxy error logs; include response metadata. */
  async listLogsWithResponse(
    options: AnalyticsListLogsOptions = {},
  ): Promise<ApiResponse<AnalyticsListLogsResponse>> {
    return this.#client._callWithResponse<AnalyticsListLogsResponse>(
      {
        operationId: "analytics_logs_retrieve",
        method: "GET",
        path: "/analytics/logs",
      },
      {
        query: {
          city: options.city,
          country: options.country,
          end: options.end,
          error_code: options.errorCode,
          hostname: options.hostname,
          ledger_id: options.ledgerId,
          limit: options.limit,
          offset: options.offset,
          package_id: options.packageId,
          protocol: options.protocol,
          region: options.region,
          start: options.start,
          timezone: options.timezone,
          user_id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get traffic totals over time */
  async getOverall(options: AnalyticsGetOverallOptions = {}): Promise<AnalyticsGetOverallResponse> {
    return (await this.getOverallWithResponse(options)).data;
  }

  /** Get traffic totals over time; include response metadata. */
  async getOverallWithResponse(
    options: AnalyticsGetOverallOptions = {},
  ): Promise<ApiResponse<AnalyticsGetOverallResponse>> {
    return this.#client._callWithResponse<AnalyticsGetOverallResponse>(
      {
        operationId: "analytics_overall_retrieve",
        method: "GET",
        path: "/analytics/overall",
      },
      {
        query: {
          end: options.end,
          include_sub_users: options.includeSubUsers,
          limit: options.limit,
          offset: options.offset,
          package_id: options.packageId,
          start: options.start,
          timezone: options.timezone,
          user_id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface AuthorizationLoginOptions {
  acceptLanguage?: OperationParameter<operations["login_create"], "header", "Accept-Language">;
  body: OperationBody<operations["login_create"]>;
  request?: RequestControls;
}

export type AuthorizationLoginResponse = OperationResult<operations["login_create"]>;

export interface AuthorizationLoginWithGoogleOptions {
  acceptLanguage?: OperationParameter<
    operations["login_google_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["login_google_create"]>;
  request?: RequestControls;
}

export type AuthorizationLoginWithGoogleResponse = OperationResult<
  operations["login_google_create"]
>;

export interface AuthorizationVerifyOtpOptions {
  acceptLanguage?: OperationParameter<operations["login_otp_create"], "header", "Accept-Language">;
  body: OperationBody<operations["login_otp_create"]>;
  request?: RequestControls;
}

export type AuthorizationVerifyOtpResponse = OperationResult<operations["login_otp_create"]>;

export interface AuthorizationRecoverPasswordOptions {
  acceptLanguage?: OperationParameter<
    operations["recover_password_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["recover_password_create"]>;
  request?: RequestControls;
}

export type AuthorizationRecoverPasswordResponse = OperationResult<
  operations["recover_password_create"]
>;

export interface AuthorizationRefreshOptions {
  acceptLanguage?: OperationParameter<operations["refresh_create"], "header", "Accept-Language">;
  body: OperationBody<operations["refresh_create"]>;
  request?: RequestControls;
}

export type AuthorizationRefreshResponse = OperationResult<operations["refresh_create"]>;

export interface AuthorizationSignupOptions {
  acceptLanguage?: OperationParameter<operations["signup_create"], "header", "Accept-Language">;
  body: OperationBody<operations["signup_create"]>;
  request?: RequestControls;
}

export type AuthorizationSignupResponse = OperationResult<operations["signup_create"]>;

export class AuthorizationResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Sign in with email or username */
  async login(options: AuthorizationLoginOptions): Promise<AuthorizationLoginResponse> {
    return (await this.loginWithResponse(options)).data;
  }

  /** Sign in with email or username; include response metadata. */
  async loginWithResponse(
    options: AuthorizationLoginOptions,
  ): Promise<ApiResponse<AuthorizationLoginResponse>> {
    return this.#client._callWithResponse<AuthorizationLoginResponse>(
      {
        operationId: "login_create",
        method: "POST",
        path: "/login",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Sign in with Google */
  async loginWithGoogle(
    options: AuthorizationLoginWithGoogleOptions,
  ): Promise<AuthorizationLoginWithGoogleResponse> {
    return (await this.loginWithGoogleWithResponse(options)).data;
  }

  /** Sign in with Google; include response metadata. */
  async loginWithGoogleWithResponse(
    options: AuthorizationLoginWithGoogleOptions,
  ): Promise<ApiResponse<AuthorizationLoginWithGoogleResponse>> {
    return this.#client._callWithResponse<AuthorizationLoginWithGoogleResponse>(
      {
        operationId: "login_google_create",
        method: "POST",
        path: "/login/google",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Complete two-factor sign-in */
  async verifyOtp(options: AuthorizationVerifyOtpOptions): Promise<AuthorizationVerifyOtpResponse> {
    return (await this.verifyOtpWithResponse(options)).data;
  }

  /** Complete two-factor sign-in; include response metadata. */
  async verifyOtpWithResponse(
    options: AuthorizationVerifyOtpOptions,
  ): Promise<ApiResponse<AuthorizationVerifyOtpResponse>> {
    return this.#client._callWithResponse<AuthorizationVerifyOtpResponse>(
      {
        operationId: "login_otp_create",
        method: "POST",
        path: "/login/otp",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Send a password recovery email */
  async recoverPassword(
    options: AuthorizationRecoverPasswordOptions,
  ): Promise<AuthorizationRecoverPasswordResponse> {
    return (await this.recoverPasswordWithResponse(options)).data;
  }

  /** Send a password recovery email; include response metadata. */
  async recoverPasswordWithResponse(
    options: AuthorizationRecoverPasswordOptions,
  ): Promise<ApiResponse<AuthorizationRecoverPasswordResponse>> {
    return this.#client._callWithResponse<AuthorizationRecoverPasswordResponse>(
      {
        operationId: "recover_password_create",
        method: "POST",
        path: "/recover-password",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Refresh an access token */
  async refresh(options: AuthorizationRefreshOptions): Promise<AuthorizationRefreshResponse> {
    return (await this.refreshWithResponse(options)).data;
  }

  /** Refresh an access token; include response metadata. */
  async refreshWithResponse(
    options: AuthorizationRefreshOptions,
  ): Promise<ApiResponse<AuthorizationRefreshResponse>> {
    return this.#client._callWithResponse<AuthorizationRefreshResponse>(
      {
        operationId: "refresh_create",
        method: "POST",
        path: "/refresh",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a customer account */
  async signup(options: AuthorizationSignupOptions): Promise<AuthorizationSignupResponse> {
    return (await this.signupWithResponse(options)).data;
  }

  /** Create a customer account; include response metadata. */
  async signupWithResponse(
    options: AuthorizationSignupOptions,
  ): Promise<ApiResponse<AuthorizationSignupResponse>> {
    return this.#client._callWithResponse<AuthorizationSignupResponse>(
      {
        operationId: "signup_create",
        method: "POST",
        path: "/signup",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface CouponsListOptions {
  code?: OperationParameter<operations["coupons_list"], "query", "code">;
  limit?: OperationParameter<operations["coupons_list"], "query", "limit">;
  offset?: OperationParameter<operations["coupons_list"], "query", "offset">;
  ordering?: OperationParameter<operations["coupons_list"], "query", "ordering">;
  search?: OperationParameter<operations["coupons_list"], "query", "search">;
  type?: OperationParameter<operations["coupons_list"], "query", "type">;
  acceptLanguage?: OperationParameter<operations["coupons_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type CouponsListResponse = OperationResult<operations["coupons_list"]>;

export interface CouponsCreateOptions {
  idempotencyKey?: OperationParameter<operations["coupons_create"], "header", "Idempotency-Key">;
  acceptLanguage?: OperationParameter<operations["coupons_create"], "header", "Accept-Language">;
  body: OperationBody<operations["coupons_create"]>;
  request?: RequestControls;
}

export type CouponsCreateResponse = OperationResult<operations["coupons_create"]>;

export interface CouponsGetOptions {
  id: OperationParameter<operations["coupons_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<operations["coupons_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type CouponsGetResponse = OperationResult<operations["coupons_retrieve"]>;

export interface CouponsReplaceOptions {
  id: OperationParameter<operations["coupons_update"], "path", "id">;
  ifMatch?: OperationParameter<operations["coupons_update"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["coupons_update"], "header", "Accept-Language">;
  body: OperationBody<operations["coupons_update"]>;
  request?: RequestControls;
}

export type CouponsReplaceResponse = OperationResult<operations["coupons_update"]>;

export interface CouponsUpdateOptions {
  id: OperationParameter<operations["coupons_partial_update"], "path", "id">;
  ifMatch?: OperationParameter<operations["coupons_partial_update"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<
    operations["coupons_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["coupons_partial_update"]>;
  request?: RequestControls;
}

export type CouponsUpdateResponse = OperationResult<operations["coupons_partial_update"]>;

export interface CouponsDeleteOptions {
  id: OperationParameter<operations["coupons_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["coupons_destroy"], "header", "Idempotency-Key">;
  ifMatch?: OperationParameter<operations["coupons_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["coupons_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type CouponsDeleteResponse = OperationResult<operations["coupons_destroy"]>;

export interface CouponsListRedeemsOptions {
  code?: OperationParameter<operations["coupons_redeems_list"], "query", "code">;
  id: OperationParameter<operations["coupons_redeems_list"], "path", "id">;
  limit?: OperationParameter<operations["coupons_redeems_list"], "query", "limit">;
  offset?: OperationParameter<operations["coupons_redeems_list"], "query", "offset">;
  ordering?: OperationParameter<operations["coupons_redeems_list"], "query", "ordering">;
  type?: OperationParameter<operations["coupons_redeems_list"], "query", "type">;
  acceptLanguage?: OperationParameter<
    operations["coupons_redeems_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type CouponsListRedeemsResponse = OperationResult<operations["coupons_redeems_list"]>;

export interface CouponsCalculatePriceOptions {
  acceptLanguage?: OperationParameter<
    operations["coupons_calculate_price_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["coupons_calculate_price_create"]>;
  request?: RequestControls;
}

export type CouponsCalculatePriceResponse = OperationResult<
  operations["coupons_calculate_price_create"]
>;

export class CouponsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List available coupons */
  async list(options: CouponsListOptions = {}): Promise<CouponsListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List available coupons; include response metadata. */
  async listWithResponse(
    options: CouponsListOptions = {},
  ): Promise<ApiResponse<CouponsListResponse>> {
    return this.#client._callWithResponse<CouponsListResponse>(
      {
        operationId: "coupons_list",
        method: "GET",
        path: "/coupons",
      },
      {
        query: {
          code: options.code,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          search: options.search,
          type: options.type,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a coupon */
  async create(options: CouponsCreateOptions): Promise<CouponsCreateResponse> {
    return (await this.createWithResponse(options)).data;
  }

  /** Create a coupon; include response metadata. */
  async createWithResponse(
    options: CouponsCreateOptions,
  ): Promise<ApiResponse<CouponsCreateResponse>> {
    return this.#client._callWithResponse<CouponsCreateResponse>(
      {
        operationId: "coupons_create",
        method: "POST",
        path: "/coupons",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a coupon */
  async get(options: CouponsGetOptions): Promise<CouponsGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get a coupon; include response metadata. */
  async getWithResponse(options: CouponsGetOptions): Promise<ApiResponse<CouponsGetResponse>> {
    return this.#client._callWithResponse<CouponsGetResponse>(
      {
        operationId: "coupons_retrieve",
        method: "GET",
        path: "/coupons/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Replace a coupon */
  async replace(options: CouponsReplaceOptions): Promise<CouponsReplaceResponse> {
    return (await this.replaceWithResponse(options)).data;
  }

  /** Replace a coupon; include response metadata. */
  async replaceWithResponse(
    options: CouponsReplaceOptions,
  ): Promise<ApiResponse<CouponsReplaceResponse>> {
    return this.#client._callWithResponse<CouponsReplaceResponse>(
      {
        operationId: "coupons_update",
        method: "PUT",
        path: "/coupons/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update a coupon */
  async update(options: CouponsUpdateOptions): Promise<CouponsUpdateResponse> {
    return (await this.updateWithResponse(options)).data;
  }

  /** Update a coupon; include response metadata. */
  async updateWithResponse(
    options: CouponsUpdateOptions,
  ): Promise<ApiResponse<CouponsUpdateResponse>> {
    return this.#client._callWithResponse<CouponsUpdateResponse>(
      {
        operationId: "coupons_partial_update",
        method: "PATCH",
        path: "/coupons/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete a coupon */
  async delete(options: CouponsDeleteOptions): Promise<CouponsDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete a coupon; include response metadata. */
  async deleteWithResponse(
    options: CouponsDeleteOptions,
  ): Promise<ApiResponse<CouponsDeleteResponse>> {
    return this.#client._callWithResponse<CouponsDeleteResponse>(
      {
        operationId: "coupons_destroy",
        method: "DELETE",
        path: "/coupons/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List coupon redemptions */
  async listRedeems(options: CouponsListRedeemsOptions): Promise<CouponsListRedeemsResponse> {
    return (await this.listRedeemsWithResponse(options)).data;
  }

  /** List coupon redemptions; include response metadata. */
  async listRedeemsWithResponse(
    options: CouponsListRedeemsOptions,
  ): Promise<ApiResponse<CouponsListRedeemsResponse>> {
    return this.#client._callWithResponse<CouponsListRedeemsResponse>(
      {
        operationId: "coupons_redeems_list",
        method: "GET",
        path: "/coupons/{id}/redeems",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          code: options.code,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          type: options.type,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Calculate a discounted price */
  async calculatePrice(
    options: CouponsCalculatePriceOptions,
  ): Promise<CouponsCalculatePriceResponse> {
    return (await this.calculatePriceWithResponse(options)).data;
  }

  /** Calculate a discounted price; include response metadata. */
  async calculatePriceWithResponse(
    options: CouponsCalculatePriceOptions,
  ): Promise<ApiResponse<CouponsCalculatePriceResponse>> {
    return this.#client._callWithResponse<CouponsCalculatePriceResponse>(
      {
        operationId: "coupons_calculate_price_create",
        method: "POST",
        path: "/coupons/calculate-price",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface InvoicesListOptions {
  gateway?: OperationParameter<operations["invoices_list"], "query", "gateway">;
  internalId?: OperationParameter<operations["invoices_list"], "query", "internal_id">;
  limit?: OperationParameter<operations["invoices_list"], "query", "limit">;
  offset?: OperationParameter<operations["invoices_list"], "query", "offset">;
  ordering?: OperationParameter<operations["invoices_list"], "query", "ordering">;
  packageId?: OperationParameter<operations["invoices_list"], "query", "package__id">;
  search?: OperationParameter<operations["invoices_list"], "query", "search">;
  status?: OperationParameter<operations["invoices_list"], "query", "status">;
  type?: OperationParameter<operations["invoices_list"], "query", "type">;
  userEmail?: OperationParameter<operations["invoices_list"], "query", "user__email">;
  userId?: OperationParameter<operations["invoices_list"], "query", "user__id">;
  acceptLanguage?: OperationParameter<operations["invoices_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type InvoicesListResponse = OperationResult<operations["invoices_list"]>;

export interface InvoicesCreateOptions {
  idempotencyKey?: OperationParameter<operations["invoices_create"], "header", "Idempotency-Key">;
  acceptLanguage?: OperationParameter<operations["invoices_create"], "header", "Accept-Language">;
  body: OperationBody<operations["invoices_create"]>;
  request?: RequestControls;
}

export type InvoicesCreateResponse = OperationResult<operations["invoices_create"]>;

export interface InvoicesGetOptions {
  id: OperationParameter<operations["invoices_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<operations["invoices_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type InvoicesGetResponse = OperationResult<operations["invoices_retrieve"]>;

export interface InvoicesDeleteOptions {
  id: OperationParameter<operations["invoices_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["invoices_destroy"], "header", "Idempotency-Key">;
  ifMatch?: OperationParameter<operations["invoices_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["invoices_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type InvoicesDeleteResponse = OperationResult<operations["invoices_destroy"]>;

export interface InvoicesDownloadPdfOptions {
  id: OperationParameter<operations["invoices_download_pdf_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["invoices_download_pdf_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type InvoicesDownloadPdfResponse = FileDownload;

export interface InvoicesGetPaymentLinkOptions {
  id: OperationParameter<operations["invoices_pay_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["invoices_pay_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type InvoicesGetPaymentLinkResponse = OperationResult<operations["invoices_pay_retrieve"]>;

export interface InvoicesQuoteOptions {
  acceptLanguage?: OperationParameter<
    operations["invoices_quote_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["invoices_quote_create"]>;
  request?: RequestControls;
}

export type InvoicesQuoteResponse = OperationResult<operations["invoices_quote_create"]>;

export class InvoicesResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List invoices */
  async list(options: InvoicesListOptions = {}): Promise<InvoicesListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List invoices; include response metadata. */
  async listWithResponse(
    options: InvoicesListOptions = {},
  ): Promise<ApiResponse<InvoicesListResponse>> {
    return this.#client._callWithResponse<InvoicesListResponse>(
      {
        operationId: "invoices_list",
        method: "GET",
        path: "/invoices",
      },
      {
        query: {
          gateway: options.gateway,
          internal_id: options.internalId,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          package__id: options.packageId,
          search: options.search,
          status: options.status,
          type: options.type,
          user__email: options.userEmail,
          user__id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create an invoice */
  async create(options: InvoicesCreateOptions): Promise<InvoicesCreateResponse> {
    return (await this.createWithResponse(options)).data;
  }

  /** Create an invoice; include response metadata. */
  async createWithResponse(
    options: InvoicesCreateOptions,
  ): Promise<ApiResponse<InvoicesCreateResponse>> {
    return this.#client._callWithResponse<InvoicesCreateResponse>(
      {
        operationId: "invoices_create",
        method: "POST",
        path: "/invoices",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get an invoice */
  async get(options: InvoicesGetOptions): Promise<InvoicesGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get an invoice; include response metadata. */
  async getWithResponse(options: InvoicesGetOptions): Promise<ApiResponse<InvoicesGetResponse>> {
    return this.#client._callWithResponse<InvoicesGetResponse>(
      {
        operationId: "invoices_retrieve",
        method: "GET",
        path: "/invoices/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete an invoice */
  async delete(options: InvoicesDeleteOptions): Promise<InvoicesDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete an invoice; include response metadata. */
  async deleteWithResponse(
    options: InvoicesDeleteOptions,
  ): Promise<ApiResponse<InvoicesDeleteResponse>> {
    return this.#client._callWithResponse<InvoicesDeleteResponse>(
      {
        operationId: "invoices_destroy",
        method: "DELETE",
        path: "/invoices/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Download an invoice PDF */
  async downloadPdf(options: InvoicesDownloadPdfOptions): Promise<InvoicesDownloadPdfResponse> {
    return (await this.downloadPdfWithResponse(options)).data;
  }

  /** Download an invoice PDF; include response metadata. */
  async downloadPdfWithResponse(
    options: InvoicesDownloadPdfOptions,
  ): Promise<ApiResponse<InvoicesDownloadPdfResponse>> {
    return this.#client._callWithResponse<InvoicesDownloadPdfResponse>(
      {
        operationId: "invoices_download_pdf_retrieve",
        method: "GET",
        path: "/invoices/{id}/download/pdf",
        binary: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get an invoice payment link */
  async getPaymentLink(
    options: InvoicesGetPaymentLinkOptions,
  ): Promise<InvoicesGetPaymentLinkResponse> {
    return (await this.getPaymentLinkWithResponse(options)).data;
  }

  /** Get an invoice payment link; include response metadata. */
  async getPaymentLinkWithResponse(
    options: InvoicesGetPaymentLinkOptions,
  ): Promise<ApiResponse<InvoicesGetPaymentLinkResponse>> {
    return this.#client._callWithResponse<InvoicesGetPaymentLinkResponse>(
      {
        operationId: "invoices_pay_retrieve",
        method: "GET",
        path: "/invoices/{id}/pay",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Quote a purchase without creating an invoice */
  async quote(options: InvoicesQuoteOptions): Promise<InvoicesQuoteResponse> {
    return (await this.quoteWithResponse(options)).data;
  }

  /** Quote a purchase without creating an invoice; include response metadata. */
  async quoteWithResponse(
    options: InvoicesQuoteOptions,
  ): Promise<ApiResponse<InvoicesQuoteResponse>> {
    return this.#client._callWithResponse<InvoicesQuoteResponse>(
      {
        operationId: "invoices_quote_create",
        method: "POST",
        path: "/invoices/quote",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface LocationsListAsnsOptions {
  code?: OperationParameter<operations["locations_asn_list"], "query", "code">;
  countryCode?: OperationParameter<operations["locations_asn_list"], "query", "country__code">;
  global?: OperationParameter<operations["locations_asn_list"], "query", "global">;
  includeGeo?: OperationParameter<operations["locations_asn_list"], "query", "include_geo">;
  limit?: OperationParameter<operations["locations_asn_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_asn_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_asn_list"], "query", "min_count">;
  name?: OperationParameter<operations["locations_asn_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_asn_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_asn_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_asn_list"], "query", "package_id">;
  search?: OperationParameter<operations["locations_asn_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_asn_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListAsnsResponse = OperationResult<operations["locations_asn_list"]>;

export interface LocationsListCitiesOptions {
  code?: OperationParameter<operations["locations_cities_list"], "query", "code">;
  countryCode?: OperationParameter<operations["locations_cities_list"], "query", "country__code">;
  includeAsns?: OperationParameter<operations["locations_cities_list"], "query", "include_asns">;
  limit?: OperationParameter<operations["locations_cities_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_cities_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_cities_list"], "query", "min_count">;
  name?: OperationParameter<operations["locations_cities_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_cities_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_cities_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_cities_list"], "query", "package_id">;
  regionCode?: OperationParameter<operations["locations_cities_list"], "query", "region__code">;
  search?: OperationParameter<operations["locations_cities_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_cities_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListCitiesResponse = OperationResult<operations["locations_cities_list"]>;

export interface LocationsGetCityOptions {
  id: OperationParameter<operations["locations_cities_retrieve"], "path", "id">;
  includeAsns?: OperationParameter<
    operations["locations_cities_retrieve"],
    "query",
    "include_asns"
  >;
  maxCount?: OperationParameter<operations["locations_cities_retrieve"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_cities_retrieve"], "query", "min_count">;
  packageId: OperationParameter<operations["locations_cities_retrieve"], "query", "package_id">;
  acceptLanguage?: OperationParameter<
    operations["locations_cities_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsGetCityResponse = OperationResult<operations["locations_cities_retrieve"]>;

export interface LocationsListContinentsOptions {
  code?: OperationParameter<operations["locations_continents_list"], "query", "code">;
  limit?: OperationParameter<operations["locations_continents_list"], "query", "limit">;
  name?: OperationParameter<operations["locations_continents_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_continents_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_continents_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_continents_list"], "query", "package_id">;
  search?: OperationParameter<operations["locations_continents_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_continents_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListContinentsResponse = OperationResult<
  operations["locations_continents_list"]
>;

export interface LocationsGetContinentOptions {
  id: OperationParameter<operations["locations_continents_retrieve"], "path", "id">;
  packageId: OperationParameter<operations["locations_continents_retrieve"], "query", "package_id">;
  acceptLanguage?: OperationParameter<
    operations["locations_continents_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsGetContinentResponse = OperationResult<
  operations["locations_continents_retrieve"]
>;

export interface LocationsListCountriesOptions {
  code?: OperationParameter<operations["locations_countries_list"], "query", "code">;
  includeAsns?: OperationParameter<operations["locations_countries_list"], "query", "include_asns">;
  limit?: OperationParameter<operations["locations_countries_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_countries_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_countries_list"], "query", "min_count">;
  name?: OperationParameter<operations["locations_countries_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_countries_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_countries_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_countries_list"], "query", "package_id">;
  search?: OperationParameter<operations["locations_countries_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_countries_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListCountriesResponse = OperationResult<
  operations["locations_countries_list"]
>;

export interface LocationsGetCountryOptions {
  id: OperationParameter<operations["locations_countries_retrieve"], "path", "id">;
  includeAsns?: OperationParameter<
    operations["locations_countries_retrieve"],
    "query",
    "include_asns"
  >;
  maxCount?: OperationParameter<operations["locations_countries_retrieve"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_countries_retrieve"], "query", "min_count">;
  packageId: OperationParameter<operations["locations_countries_retrieve"], "query", "package_id">;
  acceptLanguage?: OperationParameter<
    operations["locations_countries_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsGetCountryResponse = OperationResult<
  operations["locations_countries_retrieve"]
>;

export interface LocationsListIspsOptions {
  code?: OperationParameter<operations["locations_isps_list"], "query", "code">;
  countryCode?: OperationParameter<operations["locations_isps_list"], "query", "country__code">;
  limit?: OperationParameter<operations["locations_isps_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_isps_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_isps_list"], "query", "min_count">;
  name?: OperationParameter<operations["locations_isps_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_isps_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_isps_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_isps_list"], "query", "package_id">;
  search?: OperationParameter<operations["locations_isps_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_isps_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListIspsResponse = OperationResult<operations["locations_isps_list"]>;

export interface LocationsListRegionsOptions {
  code?: OperationParameter<operations["locations_regions_list"], "query", "code">;
  countryCode?: OperationParameter<operations["locations_regions_list"], "query", "country__code">;
  includeAsns?: OperationParameter<operations["locations_regions_list"], "query", "include_asns">;
  limit?: OperationParameter<operations["locations_regions_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_regions_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_regions_list"], "query", "min_count">;
  name?: OperationParameter<operations["locations_regions_list"], "query", "name">;
  offset?: OperationParameter<operations["locations_regions_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_regions_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_regions_list"], "query", "package_id">;
  search?: OperationParameter<operations["locations_regions_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_regions_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListRegionsResponse = OperationResult<operations["locations_regions_list"]>;

export interface LocationsGetRegionOptions {
  id: OperationParameter<operations["locations_regions_retrieve"], "path", "id">;
  includeAsns?: OperationParameter<
    operations["locations_regions_retrieve"],
    "query",
    "include_asns"
  >;
  maxCount?: OperationParameter<operations["locations_regions_retrieve"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_regions_retrieve"], "query", "min_count">;
  packageId: OperationParameter<operations["locations_regions_retrieve"], "query", "package_id">;
  acceptLanguage?: OperationParameter<
    operations["locations_regions_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsGetRegionResponse = OperationResult<operations["locations_regions_retrieve"]>;

export interface LocationsListZipcodesOptions {
  asnCode?: OperationParameter<operations["locations_zipcodes_list"], "query", "asn__code">;
  cityCode?: OperationParameter<operations["locations_zipcodes_list"], "query", "city__code">;
  code?: OperationParameter<operations["locations_zipcodes_list"], "query", "code">;
  countryCode?: OperationParameter<operations["locations_zipcodes_list"], "query", "country__code">;
  ispCode?: OperationParameter<operations["locations_zipcodes_list"], "query", "isp__code">;
  limit?: OperationParameter<operations["locations_zipcodes_list"], "query", "limit">;
  maxCount?: OperationParameter<operations["locations_zipcodes_list"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_zipcodes_list"], "query", "min_count">;
  offset?: OperationParameter<operations["locations_zipcodes_list"], "query", "offset">;
  ordering?: OperationParameter<operations["locations_zipcodes_list"], "query", "ordering">;
  packageId: OperationParameter<operations["locations_zipcodes_list"], "query", "package_id">;
  regionCode?: OperationParameter<operations["locations_zipcodes_list"], "query", "region__code">;
  search?: OperationParameter<operations["locations_zipcodes_list"], "query", "search">;
  acceptLanguage?: OperationParameter<
    operations["locations_zipcodes_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsListZipcodesResponse = OperationResult<operations["locations_zipcodes_list"]>;

export interface LocationsGetZipcodeOptions {
  asnCode?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "asn__code">;
  cityCode?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "city__code">;
  code?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "code">;
  countryCode?: OperationParameter<
    operations["locations_zipcodes_retrieve"],
    "query",
    "country__code"
  >;
  id: OperationParameter<operations["locations_zipcodes_retrieve"], "path", "id">;
  ispCode?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "isp__code">;
  maxCount?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "max_count">;
  minCount?: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "min_count">;
  packageId: OperationParameter<operations["locations_zipcodes_retrieve"], "query", "package_id">;
  regionCode?: OperationParameter<
    operations["locations_zipcodes_retrieve"],
    "query",
    "region__code"
  >;
  acceptLanguage?: OperationParameter<
    operations["locations_zipcodes_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type LocationsGetZipcodeResponse = OperationResult<
  operations["locations_zipcodes_retrieve"]
>;

export class LocationsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List available autonomous systems */
  async listAsns(options: LocationsListAsnsOptions): Promise<LocationsListAsnsResponse> {
    return (await this.listAsnsWithResponse(options)).data;
  }

  /** List available autonomous systems; include response metadata. */
  async listAsnsWithResponse(
    options: LocationsListAsnsOptions,
  ): Promise<ApiResponse<LocationsListAsnsResponse>> {
    return this.#client._callWithResponse<LocationsListAsnsResponse>(
      {
        operationId: "locations_asn_list",
        method: "GET",
        path: "/locations/asn",
      },
      {
        query: {
          code: options.code,
          country__code: options.countryCode,
          global: options.global,
          include_geo: options.includeGeo,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available cities */
  async listCities(options: LocationsListCitiesOptions): Promise<LocationsListCitiesResponse> {
    return (await this.listCitiesWithResponse(options)).data;
  }

  /** List available cities; include response metadata. */
  async listCitiesWithResponse(
    options: LocationsListCitiesOptions,
  ): Promise<ApiResponse<LocationsListCitiesResponse>> {
    return this.#client._callWithResponse<LocationsListCitiesResponse>(
      {
        operationId: "locations_cities_list",
        method: "GET",
        path: "/locations/cities",
      },
      {
        query: {
          code: options.code,
          country__code: options.countryCode,
          include_asns: options.includeAsns,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          region__code: options.regionCode,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a city */
  async getCity(options: LocationsGetCityOptions): Promise<LocationsGetCityResponse> {
    return (await this.getCityWithResponse(options)).data;
  }

  /** Get a city; include response metadata. */
  async getCityWithResponse(
    options: LocationsGetCityOptions,
  ): Promise<ApiResponse<LocationsGetCityResponse>> {
    return this.#client._callWithResponse<LocationsGetCityResponse>(
      {
        operationId: "locations_cities_retrieve",
        method: "GET",
        path: "/locations/cities/{id}",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          include_asns: options.includeAsns,
          max_count: options.maxCount,
          min_count: options.minCount,
          package_id: options.packageId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available continents */
  async listContinents(
    options: LocationsListContinentsOptions,
  ): Promise<LocationsListContinentsResponse> {
    return (await this.listContinentsWithResponse(options)).data;
  }

  /** List available continents; include response metadata. */
  async listContinentsWithResponse(
    options: LocationsListContinentsOptions,
  ): Promise<ApiResponse<LocationsListContinentsResponse>> {
    return this.#client._callWithResponse<LocationsListContinentsResponse>(
      {
        operationId: "locations_continents_list",
        method: "GET",
        path: "/locations/continents",
      },
      {
        query: {
          code: options.code,
          limit: options.limit,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a continent */
  async getContinent(
    options: LocationsGetContinentOptions,
  ): Promise<LocationsGetContinentResponse> {
    return (await this.getContinentWithResponse(options)).data;
  }

  /** Get a continent; include response metadata. */
  async getContinentWithResponse(
    options: LocationsGetContinentOptions,
  ): Promise<ApiResponse<LocationsGetContinentResponse>> {
    return this.#client._callWithResponse<LocationsGetContinentResponse>(
      {
        operationId: "locations_continents_retrieve",
        method: "GET",
        path: "/locations/continents/{id}",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          package_id: options.packageId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available countries */
  async listCountries(
    options: LocationsListCountriesOptions,
  ): Promise<LocationsListCountriesResponse> {
    return (await this.listCountriesWithResponse(options)).data;
  }

  /** List available countries; include response metadata. */
  async listCountriesWithResponse(
    options: LocationsListCountriesOptions,
  ): Promise<ApiResponse<LocationsListCountriesResponse>> {
    return this.#client._callWithResponse<LocationsListCountriesResponse>(
      {
        operationId: "locations_countries_list",
        method: "GET",
        path: "/locations/countries",
      },
      {
        query: {
          code: options.code,
          include_asns: options.includeAsns,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a country */
  async getCountry(options: LocationsGetCountryOptions): Promise<LocationsGetCountryResponse> {
    return (await this.getCountryWithResponse(options)).data;
  }

  /** Get a country; include response metadata. */
  async getCountryWithResponse(
    options: LocationsGetCountryOptions,
  ): Promise<ApiResponse<LocationsGetCountryResponse>> {
    return this.#client._callWithResponse<LocationsGetCountryResponse>(
      {
        operationId: "locations_countries_retrieve",
        method: "GET",
        path: "/locations/countries/{id}",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          include_asns: options.includeAsns,
          max_count: options.maxCount,
          min_count: options.minCount,
          package_id: options.packageId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available internet service providers */
  async listIsps(options: LocationsListIspsOptions): Promise<LocationsListIspsResponse> {
    return (await this.listIspsWithResponse(options)).data;
  }

  /** List available internet service providers; include response metadata. */
  async listIspsWithResponse(
    options: LocationsListIspsOptions,
  ): Promise<ApiResponse<LocationsListIspsResponse>> {
    return this.#client._callWithResponse<LocationsListIspsResponse>(
      {
        operationId: "locations_isps_list",
        method: "GET",
        path: "/locations/isps",
      },
      {
        query: {
          code: options.code,
          country__code: options.countryCode,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available regions */
  async listRegions(options: LocationsListRegionsOptions): Promise<LocationsListRegionsResponse> {
    return (await this.listRegionsWithResponse(options)).data;
  }

  /** List available regions; include response metadata. */
  async listRegionsWithResponse(
    options: LocationsListRegionsOptions,
  ): Promise<ApiResponse<LocationsListRegionsResponse>> {
    return this.#client._callWithResponse<LocationsListRegionsResponse>(
      {
        operationId: "locations_regions_list",
        method: "GET",
        path: "/locations/regions",
      },
      {
        query: {
          code: options.code,
          country__code: options.countryCode,
          include_asns: options.includeAsns,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          name: options.name,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a region */
  async getRegion(options: LocationsGetRegionOptions): Promise<LocationsGetRegionResponse> {
    return (await this.getRegionWithResponse(options)).data;
  }

  /** Get a region; include response metadata. */
  async getRegionWithResponse(
    options: LocationsGetRegionOptions,
  ): Promise<ApiResponse<LocationsGetRegionResponse>> {
    return this.#client._callWithResponse<LocationsGetRegionResponse>(
      {
        operationId: "locations_regions_retrieve",
        method: "GET",
        path: "/locations/regions/{id}",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          include_asns: options.includeAsns,
          max_count: options.maxCount,
          min_count: options.minCount,
          package_id: options.packageId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List available ZIP codes */
  async listZipcodes(
    options: LocationsListZipcodesOptions,
  ): Promise<LocationsListZipcodesResponse> {
    return (await this.listZipcodesWithResponse(options)).data;
  }

  /** List available ZIP codes; include response metadata. */
  async listZipcodesWithResponse(
    options: LocationsListZipcodesOptions,
  ): Promise<ApiResponse<LocationsListZipcodesResponse>> {
    return this.#client._callWithResponse<LocationsListZipcodesResponse>(
      {
        operationId: "locations_zipcodes_list",
        method: "GET",
        path: "/locations/zipcodes",
      },
      {
        query: {
          asn__code: options.asnCode,
          city__code: options.cityCode,
          code: options.code,
          country__code: options.countryCode,
          isp__code: options.ispCode,
          limit: options.limit,
          max_count: options.maxCount,
          min_count: options.minCount,
          offset: options.offset,
          ordering: options.ordering,
          package_id: options.packageId,
          region__code: options.regionCode,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get an available ZIP code */
  async getZipcode(options: LocationsGetZipcodeOptions): Promise<LocationsGetZipcodeResponse> {
    return (await this.getZipcodeWithResponse(options)).data;
  }

  /** Get an available ZIP code; include response metadata. */
  async getZipcodeWithResponse(
    options: LocationsGetZipcodeOptions,
  ): Promise<ApiResponse<LocationsGetZipcodeResponse>> {
    return this.#client._callWithResponse<LocationsGetZipcodeResponse>(
      {
        operationId: "locations_zipcodes_retrieve",
        method: "GET",
        path: "/locations/zipcodes/{id}",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          asn__code: options.asnCode,
          city__code: options.cityCode,
          code: options.code,
          country__code: options.countryCode,
          isp__code: options.ispCode,
          max_count: options.maxCount,
          min_count: options.minCount,
          package_id: options.packageId,
          region__code: options.regionCode,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface NewsListOptions {
  limit?: OperationParameter<operations["news_list"], "query", "limit">;
  offset?: OperationParameter<operations["news_list"], "query", "offset">;
  ordering?: OperationParameter<operations["news_list"], "query", "ordering">;
  search?: OperationParameter<operations["news_list"], "query", "search">;
  acceptLanguage?: OperationParameter<operations["news_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type NewsListResponse = OperationResult<operations["news_list"]>;

export class NewsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List product announcements */
  async list(options: NewsListOptions = {}): Promise<NewsListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List product announcements; include response metadata. */
  async listWithResponse(options: NewsListOptions = {}): Promise<ApiResponse<NewsListResponse>> {
    return this.#client._callWithResponse<NewsListResponse>(
      {
        operationId: "news_list",
        method: "GET",
        path: "/news",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          search: options.search,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface OrdersListOptions {
  limit?: OperationParameter<operations["orders_list"], "query", "limit">;
  offset?: OperationParameter<operations["orders_list"], "query", "offset">;
  ordering?: OperationParameter<operations["orders_list"], "query", "ordering">;
  packageAlias?: OperationParameter<operations["orders_list"], "query", "package__alias">;
  packageId?: OperationParameter<operations["orders_list"], "query", "package__id">;
  packageType?: OperationParameter<operations["orders_list"], "query", "package__type">;
  search?: OperationParameter<operations["orders_list"], "query", "search">;
  userEmail?: OperationParameter<operations["orders_list"], "query", "user__email">;
  userId?: OperationParameter<operations["orders_list"], "query", "user__id">;
  acceptLanguage?: OperationParameter<operations["orders_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type OrdersListResponse = OperationResult<operations["orders_list"]>;

export interface OrdersGetOptions {
  id: OperationParameter<operations["orders_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<operations["orders_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type OrdersGetResponse = OperationResult<operations["orders_retrieve"]>;

export interface OrdersUpdateAutoRenewalOptions {
  id: OperationParameter<operations["orders_partial_update"], "path", "id">;
  ifMatch?: OperationParameter<operations["orders_partial_update"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<
    operations["orders_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["orders_partial_update"]>;
  request?: RequestControls;
}

export type OrdersUpdateAutoRenewalResponse = OperationResult<operations["orders_partial_update"]>;

export interface OrdersDeleteOptions {
  id: OperationParameter<operations["orders_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["orders_destroy"], "header", "Idempotency-Key">;
  ifMatch?: OperationParameter<operations["orders_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["orders_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type OrdersDeleteResponse = OperationResult<operations["orders_destroy"]>;

export interface OrdersResetPasswordOptions {
  acceptLanguage?: OperationParameter<
    operations["reset_password_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["reset_password_create"]>;
  request?: RequestControls;
}

export type OrdersResetPasswordResponse = OperationResult<operations["reset_password_create"]>;

export interface OrdersGetCalendarRenewalOptions {
  id: OperationParameter<operations["orders_auto_renewal_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_auto_renewal_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersGetCalendarRenewalResponse = OperationResult<
  operations["orders_auto_renewal_retrieve"]
>;

export interface OrdersSetCalendarRenewalOptions {
  id: OperationParameter<operations["orders_auto_renewal_update"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_auto_renewal_update"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_auto_renewal_update"]>;
  request?: RequestControls;
}

export type OrdersSetCalendarRenewalResponse = OperationResult<
  operations["orders_auto_renewal_update"]
>;

export interface OrdersCancelReservationOptions {
  id: OperationParameter<operations["orders_cancel_reservation_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_cancel_reservation_create"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersCancelReservationResponse = OperationResult<
  operations["orders_cancel_reservation_create"]
>;

export interface OrdersCheckoutOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_checkout_create"],
    "header",
    "Idempotency-Key"
  >;
  id: OperationParameter<operations["orders_checkout_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_checkout_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_checkout_create"]>;
  request?: RequestControls;
}

export type OrdersCheckoutResponse = OperationResult<operations["orders_checkout_create"]>;

export interface OrdersQuoteCheckoutOptions {
  id: OperationParameter<operations["orders_checkout_quote_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_checkout_quote_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_checkout_quote_create"]>;
  request?: RequestControls;
}

export type OrdersQuoteCheckoutResponse = OperationResult<
  operations["orders_checkout_quote_create"]
>;

export interface OrdersResetProxyPasswordOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_proxy_password_reset_create"],
    "header",
    "Idempotency-Key"
  >;
  endpointId?: OperationParameter<
    operations["orders_proxy_password_reset_create"],
    "query",
    "endpoint_id"
  >;
  id: OperationParameter<operations["orders_proxy_password_reset_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_proxy_password_reset_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["orders_proxy_password_reset_create"]>;
  request?: RequestControls;
}

export type OrdersResetProxyPasswordResponse = OperationResult<
  operations["orders_proxy_password_reset_create"]
>;

export interface OrdersRenewOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_renew_create"],
    "header",
    "Idempotency-Key"
  >;
  id: OperationParameter<operations["orders_renew_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_renew_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_renew_create"]>;
  request?: RequestControls;
}

export type OrdersRenewResponse = OperationResult<operations["orders_renew_create"]>;

export interface OrdersQuoteRenewalOptions {
  id: OperationParameter<operations["orders_renew_quote_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_renew_quote_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_renew_quote_create"]>;
  request?: RequestControls;
}

export type OrdersQuoteRenewalResponse = OperationResult<operations["orders_renew_quote_create"]>;

export interface OrdersGetRentalOptions {
  id: OperationParameter<operations["orders_rental_retrieve"], "path", "id">;
  limit?: OperationParameter<operations["orders_rental_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["orders_rental_retrieve"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["orders_rental_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersGetRentalResponse = OperationResult<operations["orders_rental_retrieve"]>;

export interface OrdersListReplacementsOptions {
  id: OperationParameter<operations["orders_replacement_requests_retrieve"], "path", "id">;
  limit?: OperationParameter<operations["orders_replacement_requests_retrieve"], "query", "limit">;
  offset?: OperationParameter<
    operations["orders_replacement_requests_retrieve"],
    "query",
    "offset"
  >;
  acceptLanguage?: OperationParameter<
    operations["orders_replacement_requests_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersListReplacementsResponse = OperationResult<
  operations["orders_replacement_requests_retrieve"]
>;

export interface OrdersRequestReplacementOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_replacement_requests_create"],
    "header",
    "Idempotency-Key"
  >;
  id: OperationParameter<operations["orders_replacement_requests_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["orders_replacement_requests_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_replacement_requests_create"]>;
  request?: RequestControls;
}

export type OrdersRequestReplacementResponse = OperationResult<
  operations["orders_replacement_requests_create"]
>;

export interface OrdersGetAvailabilityOptions {
  allocationMode?: OperationParameter<
    operations["orders_availability_retrieve"],
    "query",
    "allocation_mode"
  >;
  cityId?: OperationParameter<operations["orders_availability_retrieve"], "query", "city_id">;
  countryCode?: OperationParameter<
    operations["orders_availability_retrieve"],
    "query",
    "country_code"
  >;
  networkClass?: OperationParameter<
    operations["orders_availability_retrieve"],
    "query",
    "network_class"
  >;
  operator?: OperationParameter<operations["orders_availability_retrieve"], "query", "operator">;
  packageId?: OperationParameter<operations["orders_availability_retrieve"], "query", "package_id">;
  regionId?: OperationParameter<operations["orders_availability_retrieve"], "query", "region_id">;
  termId?: OperationParameter<operations["orders_availability_retrieve"], "query", "term_id">;
  acceptLanguage?: OperationParameter<
    operations["orders_availability_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersGetAvailabilityResponse = OperationResult<
  operations["orders_availability_retrieve"]
>;

export interface OrdersListCatalogOptions {
  limit?: OperationParameter<operations["orders_catalog_retrieve"], "query", "limit">;
  offset?: OperationParameter<operations["orders_catalog_retrieve"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["orders_catalog_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersListCatalogResponse = OperationResult<operations["orders_catalog_retrieve"]>;

export interface OrdersReserveIspCartOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_isp_cart_purchase_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["orders_isp_cart_purchase_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["orders_isp_cart_purchase_create"]>;
  request?: RequestControls;
}

export type OrdersReserveIspCartResponse = OperationResult<
  operations["orders_isp_cart_purchase_create"]
>;

export interface OrdersListProductsOptions {
  acceptLanguage?: OperationParameter<
    operations["orders_products_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type OrdersListProductsResponse = OperationResult<operations["orders_products_retrieve"]>;

export interface OrdersReserveOptions {
  idempotencyKey?: OperationParameter<
    operations["orders_purchase_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["orders_purchase_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["orders_purchase_create"]>;
  request?: RequestControls;
}

export type OrdersReserveResponse = OperationResult<operations["orders_purchase_create"]>;

export interface OrdersQuotePurchaseOptions {
  acceptLanguage?: OperationParameter<
    operations["orders_purchase_quote_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["orders_purchase_quote_create"]>;
  request?: RequestControls;
}

export type OrdersQuotePurchaseResponse = OperationResult<
  operations["orders_purchase_quote_create"]
>;

export class OrdersResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List active orders */
  async list(options: OrdersListOptions = {}): Promise<OrdersListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List active orders; include response metadata. */
  async listWithResponse(
    options: OrdersListOptions = {},
  ): Promise<ApiResponse<OrdersListResponse>> {
    return this.#client._callWithResponse<OrdersListResponse>(
      {
        operationId: "orders_list",
        method: "GET",
        path: "/orders",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          package__alias: options.packageAlias,
          package__id: options.packageId,
          package__type: options.packageType,
          search: options.search,
          user__email: options.userEmail,
          user__id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get an order */
  async get(options: OrdersGetOptions): Promise<OrdersGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get an order; include response metadata. */
  async getWithResponse(options: OrdersGetOptions): Promise<ApiResponse<OrdersGetResponse>> {
    return this.#client._callWithResponse<OrdersGetResponse>(
      {
        operationId: "orders_retrieve",
        method: "GET",
        path: "/orders/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update order auto-renewal */
  async updateAutoRenewal(
    options: OrdersUpdateAutoRenewalOptions,
  ): Promise<OrdersUpdateAutoRenewalResponse> {
    return (await this.updateAutoRenewalWithResponse(options)).data;
  }

  /** Update order auto-renewal; include response metadata. */
  async updateAutoRenewalWithResponse(
    options: OrdersUpdateAutoRenewalOptions,
  ): Promise<ApiResponse<OrdersUpdateAutoRenewalResponse>> {
    return this.#client._callWithResponse<OrdersUpdateAutoRenewalResponse>(
      {
        operationId: "orders_partial_update",
        method: "PATCH",
        path: "/orders/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete a sub-user order */
  async delete(options: OrdersDeleteOptions): Promise<OrdersDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete a sub-user order; include response metadata. */
  async deleteWithResponse(
    options: OrdersDeleteOptions,
  ): Promise<ApiResponse<OrdersDeleteResponse>> {
    return this.#client._callWithResponse<OrdersDeleteResponse>(
      {
        operationId: "orders_destroy",
        method: "DELETE",
        path: "/orders/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Confirm an account password reset or rotate an order's proxy password */
  async resetPassword(
    options: OrdersResetPasswordOptions = {},
  ): Promise<OrdersResetPasswordResponse> {
    return (await this.resetPasswordWithResponse(options)).data;
  }

  /** Confirm an account password reset or rotate an order's proxy password; include response metadata. */
  async resetPasswordWithResponse(
    options: OrdersResetPasswordOptions = {},
  ): Promise<ApiResponse<OrdersResetPasswordResponse>> {
    return this.#client._callWithResponse<OrdersResetPasswordResponse>(
      {
        operationId: "reset_password_create",
        method: "POST",
        path: "/reset-password",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read static calendar renewal settings */
  async getCalendarRenewal(
    options: OrdersGetCalendarRenewalOptions,
  ): Promise<OrdersGetCalendarRenewalResponse> {
    return (await this.getCalendarRenewalWithResponse(options)).data;
  }

  /** Read static calendar renewal settings; include response metadata. */
  async getCalendarRenewalWithResponse(
    options: OrdersGetCalendarRenewalOptions,
  ): Promise<ApiResponse<OrdersGetCalendarRenewalResponse>> {
    return this.#client._callWithResponse<OrdersGetCalendarRenewalResponse>(
      {
        operationId: "orders_auto_renewal_retrieve",
        method: "GET",
        path: "/orders/{id}/auto-renewal",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Set static calendar renewal settings */
  async setCalendarRenewal(
    options: OrdersSetCalendarRenewalOptions,
  ): Promise<OrdersSetCalendarRenewalResponse> {
    return (await this.setCalendarRenewalWithResponse(options)).data;
  }

  /** Set static calendar renewal settings; include response metadata. */
  async setCalendarRenewalWithResponse(
    options: OrdersSetCalendarRenewalOptions,
  ): Promise<ApiResponse<OrdersSetCalendarRenewalResponse>> {
    return this.#client._callWithResponse<OrdersSetCalendarRenewalResponse>(
      {
        operationId: "orders_auto_renewal_update",
        method: "PUT",
        path: "/orders/{id}/auto-renewal",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Cancel an unissued reservation */
  async cancelReservation(
    options: OrdersCancelReservationOptions,
  ): Promise<OrdersCancelReservationResponse> {
    return (await this.cancelReservationWithResponse(options)).data;
  }

  /** Cancel an unissued reservation; include response metadata. */
  async cancelReservationWithResponse(
    options: OrdersCancelReservationOptions,
  ): Promise<ApiResponse<OrdersCancelReservationResponse>> {
    return this.#client._callWithResponse<OrdersCancelReservationResponse>(
      {
        operationId: "orders_cancel_reservation_create",
        method: "POST",
        path: "/orders/{id}/cancel-reservation",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Check out a rental reservation */
  async checkout(options: OrdersCheckoutOptions): Promise<OrdersCheckoutResponse> {
    return (await this.checkoutWithResponse(options)).data;
  }

  /** Check out a rental reservation; include response metadata. */
  async checkoutWithResponse(
    options: OrdersCheckoutOptions,
  ): Promise<ApiResponse<OrdersCheckoutResponse>> {
    return this.#client._callWithResponse<OrdersCheckoutResponse>(
      {
        operationId: "orders_checkout_create",
        method: "POST",
        path: "/orders/{id}/checkout",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Quote order checkout */
  async quoteCheckout(options: OrdersQuoteCheckoutOptions): Promise<OrdersQuoteCheckoutResponse> {
    return (await this.quoteCheckoutWithResponse(options)).data;
  }

  /** Quote order checkout; include response metadata. */
  async quoteCheckoutWithResponse(
    options: OrdersQuoteCheckoutOptions,
  ): Promise<ApiResponse<OrdersQuoteCheckoutResponse>> {
    return this.#client._callWithResponse<OrdersQuoteCheckoutResponse>(
      {
        operationId: "orders_checkout_quote_create",
        method: "POST",
        path: "/orders/{id}/checkout/quote",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Rotate the password for a static rental order */
  async resetProxyPassword(
    options: OrdersResetProxyPasswordOptions,
  ): Promise<OrdersResetProxyPasswordResponse> {
    return (await this.resetProxyPasswordWithResponse(options)).data;
  }

  /** Rotate the password for a static rental order; include response metadata. */
  async resetProxyPasswordWithResponse(
    options: OrdersResetProxyPasswordOptions,
  ): Promise<ApiResponse<OrdersResetProxyPasswordResponse>> {
    return this.#client._callWithResponse<OrdersResetProxyPasswordResponse>(
      {
        operationId: "orders_proxy_password_reset_create",
        method: "POST",
        path: "/orders/{id}/proxy-password/reset",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        query: {
          endpoint_id: options.endpointId,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Renew an order */
  async renew(options: OrdersRenewOptions): Promise<OrdersRenewResponse> {
    return (await this.renewWithResponse(options)).data;
  }

  /** Renew an order; include response metadata. */
  async renewWithResponse(options: OrdersRenewOptions): Promise<ApiResponse<OrdersRenewResponse>> {
    return this.#client._callWithResponse<OrdersRenewResponse>(
      {
        operationId: "orders_renew_create",
        method: "POST",
        path: "/orders/{id}/renew",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Quote order renewal */
  async quoteRenewal(options: OrdersQuoteRenewalOptions): Promise<OrdersQuoteRenewalResponse> {
    return (await this.quoteRenewalWithResponse(options)).data;
  }

  /** Quote order renewal; include response metadata. */
  async quoteRenewalWithResponse(
    options: OrdersQuoteRenewalOptions,
  ): Promise<ApiResponse<OrdersQuoteRenewalResponse>> {
    return this.#client._callWithResponse<OrdersQuoteRenewalResponse>(
      {
        operationId: "orders_renew_quote_create",
        method: "POST",
        path: "/orders/{id}/renew/quote",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read order rental */
  async getRental(options: OrdersGetRentalOptions): Promise<OrdersGetRentalResponse> {
    return (await this.getRentalWithResponse(options)).data;
  }

  /** Read order rental; include response metadata. */
  async getRentalWithResponse(
    options: OrdersGetRentalOptions,
  ): Promise<ApiResponse<OrdersGetRentalResponse>> {
    return this.#client._callWithResponse<OrdersGetRentalResponse>(
      {
        operationId: "orders_rental_retrieve",
        method: "GET",
        path: "/orders/{id}/rental",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List order replacement requests */
  async listReplacements(
    options: OrdersListReplacementsOptions,
  ): Promise<OrdersListReplacementsResponse> {
    return (await this.listReplacementsWithResponse(options)).data;
  }

  /** List order replacement requests; include response metadata. */
  async listReplacementsWithResponse(
    options: OrdersListReplacementsOptions,
  ): Promise<ApiResponse<OrdersListReplacementsResponse>> {
    return this.#client._callWithResponse<OrdersListReplacementsResponse>(
      {
        operationId: "orders_replacement_requests_retrieve",
        method: "GET",
        path: "/orders/{id}/replacement-requests",
      },
      {
        path: {
          id: options.id,
        },
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Request an IP replacement */
  async requestReplacement(
    options: OrdersRequestReplacementOptions,
  ): Promise<OrdersRequestReplacementResponse> {
    return (await this.requestReplacementWithResponse(options)).data;
  }

  /** Request an IP replacement; include response metadata. */
  async requestReplacementWithResponse(
    options: OrdersRequestReplacementOptions,
  ): Promise<ApiResponse<OrdersRequestReplacementResponse>> {
    return this.#client._callWithResponse<OrdersRequestReplacementResponse>(
      {
        operationId: "orders_replacement_requests_create",
        method: "POST",
        path: "/orders/{id}/replacement-requests",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Available static rental locations */
  async getAvailability(
    options: OrdersGetAvailabilityOptions = {},
  ): Promise<OrdersGetAvailabilityResponse> {
    return (await this.getAvailabilityWithResponse(options)).data;
  }

  /** Available static rental locations; include response metadata. */
  async getAvailabilityWithResponse(
    options: OrdersGetAvailabilityOptions = {},
  ): Promise<ApiResponse<OrdersGetAvailabilityResponse>> {
    return this.#client._callWithResponse<OrdersGetAvailabilityResponse>(
      {
        operationId: "orders_availability_retrieve",
        method: "GET",
        path: "/orders/availability",
      },
      {
        query: {
          allocation_mode: options.allocationMode,
          city_id: options.cityId,
          country_code: options.countryCode,
          network_class: options.networkClass,
          operator: options.operator,
          package_id: options.packageId,
          region_id: options.regionId,
          term_id: options.termId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List static rental offers */
  async listCatalog(options: OrdersListCatalogOptions = {}): Promise<OrdersListCatalogResponse> {
    return (await this.listCatalogWithResponse(options)).data;
  }

  /** List static rental offers; include response metadata. */
  async listCatalogWithResponse(
    options: OrdersListCatalogOptions = {},
  ): Promise<ApiResponse<OrdersListCatalogResponse>> {
    return this.#client._callWithResponse<OrdersListCatalogResponse>(
      {
        operationId: "orders_catalog_retrieve",
        method: "GET",
        path: "/orders/catalog",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Reserve an ISP cart */
  async reserveIspCart(
    options: OrdersReserveIspCartOptions,
  ): Promise<OrdersReserveIspCartResponse> {
    return (await this.reserveIspCartWithResponse(options)).data;
  }

  /** Reserve an ISP cart; include response metadata. */
  async reserveIspCartWithResponse(
    options: OrdersReserveIspCartOptions,
  ): Promise<ApiResponse<OrdersReserveIspCartResponse>> {
    return this.#client._callWithResponse<OrdersReserveIspCartResponse>(
      {
        operationId: "orders_isp_cart_purchase_create",
        method: "POST",
        path: "/orders/isp-cart/purchase",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Available proxy products */
  async listProducts(options: OrdersListProductsOptions = {}): Promise<OrdersListProductsResponse> {
    return (await this.listProductsWithResponse(options)).data;
  }

  /** Available proxy products; include response metadata. */
  async listProductsWithResponse(
    options: OrdersListProductsOptions = {},
  ): Promise<ApiResponse<OrdersListProductsResponse>> {
    return this.#client._callWithResponse<OrdersListProductsResponse>(
      {
        operationId: "orders_products_retrieve",
        method: "GET",
        path: "/orders/products",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Reserve a new Order */
  async reserve(options: OrdersReserveOptions = {}): Promise<OrdersReserveResponse> {
    return (await this.reserveWithResponse(options)).data;
  }

  /** Reserve a new Order; include response metadata. */
  async reserveWithResponse(
    options: OrdersReserveOptions = {},
  ): Promise<ApiResponse<OrdersReserveResponse>> {
    return this.#client._callWithResponse<OrdersReserveResponse>(
      {
        operationId: "orders_purchase_create",
        method: "POST",
        path: "/orders/purchase",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Quote a static rental selection */
  async quotePurchase(
    options: OrdersQuotePurchaseOptions = {},
  ): Promise<OrdersQuotePurchaseResponse> {
    return (await this.quotePurchaseWithResponse(options)).data;
  }

  /** Quote a static rental selection; include response metadata. */
  async quotePurchaseWithResponse(
    options: OrdersQuotePurchaseOptions = {},
  ): Promise<ApiResponse<OrdersQuotePurchaseResponse>> {
    return this.#client._callWithResponse<OrdersQuotePurchaseResponse>(
      {
        operationId: "orders_purchase_quote_create",
        method: "POST",
        path: "/orders/purchase/quote",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface PackagesListOptions {
  alias?: OperationParameter<operations["packages_list"], "query", "alias">;
  limit?: OperationParameter<operations["packages_list"], "query", "limit">;
  offset?: OperationParameter<operations["packages_list"], "query", "offset">;
  ordering?: OperationParameter<operations["packages_list"], "query", "ordering">;
  pricingUnit?: OperationParameter<operations["packages_list"], "query", "pricing_unit">;
  search?: OperationParameter<operations["packages_list"], "query", "search">;
  type?: OperationParameter<operations["packages_list"], "query", "type">;
  acceptLanguage?: OperationParameter<operations["packages_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type PackagesListResponse = OperationResult<operations["packages_list"]>;

export interface PackagesListCommissionsOptions {
  alias?: OperationParameter<operations["packages_commissions_list"], "query", "alias">;
  limit?: OperationParameter<operations["packages_commissions_list"], "query", "limit">;
  offset?: OperationParameter<operations["packages_commissions_list"], "query", "offset">;
  ordering?: OperationParameter<operations["packages_commissions_list"], "query", "ordering">;
  pricingUnit?: OperationParameter<
    operations["packages_commissions_list"],
    "query",
    "pricing_unit"
  >;
  type?: OperationParameter<operations["packages_commissions_list"], "query", "type">;
  acceptLanguage?: OperationParameter<
    operations["packages_commissions_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type PackagesListCommissionsResponse = OperationResult<
  operations["packages_commissions_list"]
>;

export class PackagesResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List available proxy packages */
  async list(options: PackagesListOptions = {}): Promise<PackagesListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List available proxy packages; include response metadata. */
  async listWithResponse(
    options: PackagesListOptions = {},
  ): Promise<ApiResponse<PackagesListResponse>> {
    return this.#client._callWithResponse<PackagesListResponse>(
      {
        operationId: "packages_list",
        method: "GET",
        path: "/packages",
      },
      {
        query: {
          alias: options.alias,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          pricing_unit: options.pricingUnit,
          search: options.search,
          type: options.type,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List affiliate package commissions */
  async listCommissions(
    options: PackagesListCommissionsOptions = {},
  ): Promise<PackagesListCommissionsResponse> {
    return (await this.listCommissionsWithResponse(options)).data;
  }

  /** List affiliate package commissions; include response metadata. */
  async listCommissionsWithResponse(
    options: PackagesListCommissionsOptions = {},
  ): Promise<ApiResponse<PackagesListCommissionsResponse>> {
    return this.#client._callWithResponse<PackagesListCommissionsResponse>(
      {
        operationId: "packages_commissions_list",
        method: "GET",
        path: "/packages/commissions",
      },
      {
        query: {
          alias: options.alias,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          pricing_unit: options.pricingUnit,
          type: options.type,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface ProfileGetOptions {
  acceptLanguage?: OperationParameter<operations["profile_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type ProfileGetResponse = OperationResult<operations["profile_retrieve"]>;

export interface ProfileUpdateOptions {
  ifMatch?: OperationParameter<operations["profile_partial_update"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<
    operations["profile_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["profile_partial_update"]>;
  request?: RequestControls;
}

export type ProfileUpdateResponse = OperationResult<operations["profile_partial_update"]>;

export interface ProfileDeleteOptions {
  ifMatch?: OperationParameter<operations["profile_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["profile_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type ProfileDeleteResponse = OperationResult<operations["profile_destroy"]>;

export interface ProfileConfirmTwoFactorOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_2fa_confirm_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["profile_2fa_confirm_create"]>;
  request?: RequestControls;
}

export type ProfileConfirmTwoFactorResponse = OperationResult<
  operations["profile_2fa_confirm_create"]
>;

export interface ProfileDisableTwoFactorOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_2fa_disable_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["profile_2fa_disable_create"]>;
  request?: RequestControls;
}

export type ProfileDisableTwoFactorResponse = OperationResult<
  operations["profile_2fa_disable_create"]
>;

export interface ProfileSetupTwoFactorOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_2fa_setup_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["profile_2fa_setup_create"]>;
  request?: RequestControls;
}

export type ProfileSetupTwoFactorResponse = OperationResult<operations["profile_2fa_setup_create"]>;

export interface ProfileGetTwoFactorStatusOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_2fa_status_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type ProfileGetTwoFactorStatusResponse = OperationResult<
  operations["profile_2fa_status_retrieve"]
>;

export interface ProfileChangePasswordOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_change_password_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["profile_change_password_create"]>;
  request?: RequestControls;
}

export type ProfileChangePasswordResponse = OperationResult<
  operations["profile_change_password_create"]
>;

export interface ProfileListSocialAccountsOptions {
  acceptLanguage?: OperationParameter<
    operations["profileSocialAccounts"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type ProfileListSocialAccountsResponse = OperationResult<
  operations["profileSocialAccounts"]
>;

export interface ProfileConnectGoogleOptions {
  acceptLanguage?: OperationParameter<
    operations["profileConnectGoogle"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["profileConnectGoogle"]>;
  request?: RequestControls;
}

export type ProfileConnectGoogleResponse = OperationResult<operations["profileConnectGoogle"]>;

export interface ProfileRegenerateTwoFactorCodesOptions {
  acceptLanguage?: OperationParameter<
    operations["profile_2fa_regenerate_create"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["profile_2fa_regenerate_create"]>;
  request?: RequestControls;
}

export type ProfileRegenerateTwoFactorCodesResponse = OperationResult<
  operations["profile_2fa_regenerate_create"]
>;

export interface ProfileListLoginHistoryOptions {
  limit?: OperationParameter<operations["profileLoginHistory"], "query", "limit">;
  offset?: OperationParameter<operations["profileLoginHistory"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["profileLoginHistory"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type ProfileListLoginHistoryResponse = OperationResult<operations["profileLoginHistory"]>;

export class ProfileResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Get the current profile */
  async get(options: ProfileGetOptions = {}): Promise<ProfileGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get the current profile; include response metadata. */
  async getWithResponse(options: ProfileGetOptions = {}): Promise<ApiResponse<ProfileGetResponse>> {
    return this.#client._callWithResponse<ProfileGetResponse>(
      {
        operationId: "profile_retrieve",
        method: "GET",
        path: "/profile",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update the current profile */
  async update(options: ProfileUpdateOptions = {}): Promise<ProfileUpdateResponse> {
    return (await this.updateWithResponse(options)).data;
  }

  /** Update the current profile; include response metadata. */
  async updateWithResponse(
    options: ProfileUpdateOptions = {},
  ): Promise<ApiResponse<ProfileUpdateResponse>> {
    return this.#client._callWithResponse<ProfileUpdateResponse>(
      {
        operationId: "profile_partial_update",
        method: "PATCH",
        path: "/profile",
      },
      {
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete the current account */
  async delete(options: ProfileDeleteOptions = {}): Promise<ProfileDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete the current account; include response metadata. */
  async deleteWithResponse(
    options: ProfileDeleteOptions = {},
  ): Promise<ApiResponse<ProfileDeleteResponse>> {
    return this.#client._callWithResponse<ProfileDeleteResponse>(
      {
        operationId: "profile_destroy",
        method: "DELETE",
        path: "/profile",
      },
      {
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Manage two-factor authentication */
  async confirmTwoFactor(
    options: ProfileConfirmTwoFactorOptions = {},
  ): Promise<ProfileConfirmTwoFactorResponse> {
    return (await this.confirmTwoFactorWithResponse(options)).data;
  }

  /** Manage two-factor authentication; include response metadata. */
  async confirmTwoFactorWithResponse(
    options: ProfileConfirmTwoFactorOptions = {},
  ): Promise<ApiResponse<ProfileConfirmTwoFactorResponse>> {
    return this.#client._callWithResponse<ProfileConfirmTwoFactorResponse>(
      {
        operationId: "profile_2fa_confirm_create",
        method: "POST",
        path: "/profile/2fa/confirm",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Manage two-factor authentication */
  async disableTwoFactor(
    options: ProfileDisableTwoFactorOptions = {},
  ): Promise<ProfileDisableTwoFactorResponse> {
    return (await this.disableTwoFactorWithResponse(options)).data;
  }

  /** Manage two-factor authentication; include response metadata. */
  async disableTwoFactorWithResponse(
    options: ProfileDisableTwoFactorOptions = {},
  ): Promise<ApiResponse<ProfileDisableTwoFactorResponse>> {
    return this.#client._callWithResponse<ProfileDisableTwoFactorResponse>(
      {
        operationId: "profile_2fa_disable_create",
        method: "POST",
        path: "/profile/2fa/disable",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Manage two-factor authentication */
  async setupTwoFactor(
    options: ProfileSetupTwoFactorOptions = {},
  ): Promise<ProfileSetupTwoFactorResponse> {
    return (await this.setupTwoFactorWithResponse(options)).data;
  }

  /** Manage two-factor authentication; include response metadata. */
  async setupTwoFactorWithResponse(
    options: ProfileSetupTwoFactorOptions = {},
  ): Promise<ApiResponse<ProfileSetupTwoFactorResponse>> {
    return this.#client._callWithResponse<ProfileSetupTwoFactorResponse>(
      {
        operationId: "profile_2fa_setup_create",
        method: "POST",
        path: "/profile/2fa/setup",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get two-factor authentication status */
  async getTwoFactorStatus(
    options: ProfileGetTwoFactorStatusOptions = {},
  ): Promise<ProfileGetTwoFactorStatusResponse> {
    return (await this.getTwoFactorStatusWithResponse(options)).data;
  }

  /** Get two-factor authentication status; include response metadata. */
  async getTwoFactorStatusWithResponse(
    options: ProfileGetTwoFactorStatusOptions = {},
  ): Promise<ApiResponse<ProfileGetTwoFactorStatusResponse>> {
    return this.#client._callWithResponse<ProfileGetTwoFactorStatusResponse>(
      {
        operationId: "profile_2fa_status_retrieve",
        method: "GET",
        path: "/profile/2fa/status",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Change the account password */
  async changePassword(
    options: ProfileChangePasswordOptions,
  ): Promise<ProfileChangePasswordResponse> {
    return (await this.changePasswordWithResponse(options)).data;
  }

  /** Change the account password; include response metadata. */
  async changePasswordWithResponse(
    options: ProfileChangePasswordOptions,
  ): Promise<ApiResponse<ProfileChangePasswordResponse>> {
    return this.#client._callWithResponse<ProfileChangePasswordResponse>(
      {
        operationId: "profile_change_password_create",
        method: "POST",
        path: "/profile/change-password",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List social account connections */
  async listSocialAccounts(
    options: ProfileListSocialAccountsOptions = {},
  ): Promise<ProfileListSocialAccountsResponse> {
    return (await this.listSocialAccountsWithResponse(options)).data;
  }

  /** List social account connections; include response metadata. */
  async listSocialAccountsWithResponse(
    options: ProfileListSocialAccountsOptions = {},
  ): Promise<ApiResponse<ProfileListSocialAccountsResponse>> {
    return this.#client._callWithResponse<ProfileListSocialAccountsResponse>(
      {
        operationId: "profileSocialAccounts",
        method: "GET",
        path: "/profile/social-accounts",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Connect Google to the signed-in account */
  async connectGoogle(options: ProfileConnectGoogleOptions): Promise<ProfileConnectGoogleResponse> {
    return (await this.connectGoogleWithResponse(options)).data;
  }

  /** Connect Google to the signed-in account; include response metadata. */
  async connectGoogleWithResponse(
    options: ProfileConnectGoogleOptions,
  ): Promise<ApiResponse<ProfileConnectGoogleResponse>> {
    return this.#client._callWithResponse<ProfileConnectGoogleResponse>(
      {
        operationId: "profileConnectGoogle",
        method: "POST",
        path: "/profile/social-accounts/google",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Manage two-factor authentication */
  async regenerateTwoFactorCodes(
    options: ProfileRegenerateTwoFactorCodesOptions = {},
  ): Promise<ProfileRegenerateTwoFactorCodesResponse> {
    return (await this.regenerateTwoFactorCodesWithResponse(options)).data;
  }

  /** Manage two-factor authentication; include response metadata. */
  async regenerateTwoFactorCodesWithResponse(
    options: ProfileRegenerateTwoFactorCodesOptions = {},
  ): Promise<ApiResponse<ProfileRegenerateTwoFactorCodesResponse>> {
    return this.#client._callWithResponse<ProfileRegenerateTwoFactorCodesResponse>(
      {
        operationId: "profile_2fa_regenerate_create",
        method: "POST",
        path: "/profile/2fa/regenerate",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List your recent successful sign-ins */
  async listLoginHistory(
    options: ProfileListLoginHistoryOptions = {},
  ): Promise<ProfileListLoginHistoryResponse> {
    return (await this.listLoginHistoryWithResponse(options)).data;
  }

  /** List your recent successful sign-ins; include response metadata. */
  async listLoginHistoryWithResponse(
    options: ProfileListLoginHistoryOptions = {},
  ): Promise<ApiResponse<ProfileListLoginHistoryResponse>> {
    return this.#client._callWithResponse<ProfileListLoginHistoryResponse>(
      {
        operationId: "profileLoginHistory",
        method: "GET",
        path: "/profile/login-history",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface ProvidersListDataBalancesOptions {
  limit?: OperationParameter<operations["providers_data_balances_list"], "query", "limit">;
  offset?: OperationParameter<operations["providers_data_balances_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<
    operations["providers_data_balances_list"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type ProvidersListDataBalancesResponse = OperationResult<
  operations["providers_data_balances_list"]
>;

export class ProvidersResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List provider data balances */
  async listDataBalances(
    options: ProvidersListDataBalancesOptions = {},
  ): Promise<ProvidersListDataBalancesResponse> {
    return (await this.listDataBalancesWithResponse(options)).data;
  }

  /** List provider data balances; include response metadata. */
  async listDataBalancesWithResponse(
    options: ProvidersListDataBalancesOptions = {},
  ): Promise<ApiResponse<ProvidersListDataBalancesResponse>> {
    return this.#client._callWithResponse<ProvidersListDataBalancesResponse>(
      {
        operationId: "providers_data_balances_list",
        method: "GET",
        path: "/providers/data-balances",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface ProxiesGenerateOptions {
  acceptLanguage?: OperationParameter<
    operations["proxies_generate_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["proxies_generate_create"]>;
  request?: RequestControls;
}

export type ProxiesGenerateResponse = OperationResult<operations["proxies_generate_create"]>;

export class ProxiesResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Generate proxy credentials */
  async generate(options: ProxiesGenerateOptions): Promise<ProxiesGenerateResponse> {
    return (await this.generateWithResponse(options)).data;
  }

  /** Generate proxy credentials; include response metadata. */
  async generateWithResponse(
    options: ProxiesGenerateOptions,
  ): Promise<ApiResponse<ProxiesGenerateResponse>> {
    return this.#client._callWithResponse<ProxiesGenerateResponse>(
      {
        operationId: "proxies_generate_create",
        method: "POST",
        path: "/proxies/generate",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface RewardsListOptions {
  level?: OperationParameter<operations["rewards_list"], "query", "level">;
  limit?: OperationParameter<operations["rewards_list"], "query", "limit">;
  offset?: OperationParameter<operations["rewards_list"], "query", "offset">;
  ordering?: OperationParameter<operations["rewards_list"], "query", "ordering">;
  userEmail?: OperationParameter<operations["rewards_list"], "query", "user__email">;
  userId?: OperationParameter<operations["rewards_list"], "query", "user__id">;
  acceptLanguage?: OperationParameter<operations["rewards_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type RewardsListResponse = OperationResult<operations["rewards_list"]>;

export interface RewardsClaimOptions {
  acceptLanguage?: OperationParameter<
    operations["rewards_claim_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["rewards_claim_create"]>;
  request?: RequestControls;
}

export type RewardsClaimResponse = OperationResult<operations["rewards_claim_create"]>;

export class RewardsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List account rewards */
  async list(options: RewardsListOptions = {}): Promise<RewardsListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List account rewards; include response metadata. */
  async listWithResponse(
    options: RewardsListOptions = {},
  ): Promise<ApiResponse<RewardsListResponse>> {
    return this.#client._callWithResponse<RewardsListResponse>(
      {
        operationId: "rewards_list",
        method: "GET",
        path: "/rewards",
      },
      {
        query: {
          level: options.level,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          user__email: options.userEmail,
          user__id: options.userId,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Claim available rewards */
  async claim(options: RewardsClaimOptions): Promise<RewardsClaimResponse> {
    return (await this.claimWithResponse(options)).data;
  }

  /** Claim available rewards; include response metadata. */
  async claimWithResponse(
    options: RewardsClaimOptions,
  ): Promise<ApiResponse<RewardsClaimResponse>> {
    return this.#client._callWithResponse<RewardsClaimResponse>(
      {
        operationId: "rewards_claim_create",
        method: "POST",
        path: "/rewards/claim",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface SettingsGetOptions {
  acceptLanguage?: OperationParameter<operations["settings_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type SettingsGetResponse = OperationResult<operations["settings_retrieve"]>;

export class SettingsResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Get account settings */
  async get(options: SettingsGetOptions = {}): Promise<SettingsGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get account settings; include response metadata. */
  async getWithResponse(
    options: SettingsGetOptions = {},
  ): Promise<ApiResponse<SettingsGetResponse>> {
    return this.#client._callWithResponse<SettingsGetResponse>(
      {
        operationId: "settings_retrieve",
        method: "GET",
        path: "/settings",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface TelegramDashboardGetConnectionOptions {
  acceptLanguage?: OperationParameter<
    operations["integrations_telegram_connection_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type TelegramDashboardGetConnectionResponse = OperationResult<
  operations["integrations_telegram_connection_retrieve"]
>;

export interface TelegramDashboardUpdateConnectionOptions {
  acceptLanguage?: OperationParameter<
    operations["integrations_telegram_connection_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["integrations_telegram_connection_partial_update"]>;
  request?: RequestControls;
}

export type TelegramDashboardUpdateConnectionResponse = OperationResult<
  operations["integrations_telegram_connection_partial_update"]
>;

export interface TelegramDashboardDeleteConnectionOptions {
  acceptLanguage?: OperationParameter<
    operations["integrations_telegram_connection_destroy"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type TelegramDashboardDeleteConnectionResponse = OperationResult<
  operations["integrations_telegram_connection_destroy"]
>;

export interface TelegramDashboardCreateLinkOptions {
  acceptLanguage?: OperationParameter<
    operations["integrations_telegram_link_create"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type TelegramDashboardCreateLinkResponse = OperationResult<
  operations["integrations_telegram_link_create"]
>;

export class TelegramDashboardResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** Get the Telegram dashboard connection */
  async getConnection(
    options: TelegramDashboardGetConnectionOptions = {},
  ): Promise<TelegramDashboardGetConnectionResponse> {
    return (await this.getConnectionWithResponse(options)).data;
  }

  /** Get the Telegram dashboard connection; include response metadata. */
  async getConnectionWithResponse(
    options: TelegramDashboardGetConnectionOptions = {},
  ): Promise<ApiResponse<TelegramDashboardGetConnectionResponse>> {
    return this.#client._callWithResponse<TelegramDashboardGetConnectionResponse>(
      {
        operationId: "integrations_telegram_connection_retrieve",
        method: "GET",
        path: "/integrations/telegram/connection",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update Telegram dashboard preferences */
  async updateConnection(
    options: TelegramDashboardUpdateConnectionOptions = {},
  ): Promise<TelegramDashboardUpdateConnectionResponse> {
    return (await this.updateConnectionWithResponse(options)).data;
  }

  /** Update Telegram dashboard preferences; include response metadata. */
  async updateConnectionWithResponse(
    options: TelegramDashboardUpdateConnectionOptions = {},
  ): Promise<ApiResponse<TelegramDashboardUpdateConnectionResponse>> {
    return this.#client._callWithResponse<TelegramDashboardUpdateConnectionResponse>(
      {
        operationId: "integrations_telegram_connection_partial_update",
        method: "PATCH",
        path: "/integrations/telegram/connection",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Disconnect the Telegram dashboard */
  async deleteConnection(
    options: TelegramDashboardDeleteConnectionOptions = {},
  ): Promise<TelegramDashboardDeleteConnectionResponse> {
    return (await this.deleteConnectionWithResponse(options)).data;
  }

  /** Disconnect the Telegram dashboard; include response metadata. */
  async deleteConnectionWithResponse(
    options: TelegramDashboardDeleteConnectionOptions = {},
  ): Promise<ApiResponse<TelegramDashboardDeleteConnectionResponse>> {
    return this.#client._callWithResponse<TelegramDashboardDeleteConnectionResponse>(
      {
        operationId: "integrations_telegram_connection_destroy",
        method: "DELETE",
        path: "/integrations/telegram/connection",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a Telegram account link */
  async createLink(
    options: TelegramDashboardCreateLinkOptions = {},
  ): Promise<TelegramDashboardCreateLinkResponse> {
    return (await this.createLinkWithResponse(options)).data;
  }

  /** Create a Telegram account link; include response metadata. */
  async createLinkWithResponse(
    options: TelegramDashboardCreateLinkOptions = {},
  ): Promise<ApiResponse<TelegramDashboardCreateLinkResponse>> {
    return this.#client._callWithResponse<TelegramDashboardCreateLinkResponse>(
      {
        operationId: "integrations_telegram_link_create",
        method: "POST",
        path: "/integrations/telegram/link",
      },
      {
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface UsersListOptions {
  email?: OperationParameter<operations["users_list"], "query", "email">;
  id?: OperationParameter<operations["users_list"], "query", "id">;
  limit?: OperationParameter<operations["users_list"], "query", "limit">;
  offset?: OperationParameter<operations["users_list"], "query", "offset">;
  ordering?: OperationParameter<operations["users_list"], "query", "ordering">;
  packageId?: OperationParameter<operations["users_list"], "query", "package__id">;
  search?: OperationParameter<operations["users_list"], "query", "search">;
  username?: OperationParameter<operations["users_list"], "query", "username">;
  acceptLanguage?: OperationParameter<operations["users_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type UsersListResponse = OperationResult<operations["users_list"]>;

export interface UsersCreateOptions {
  idempotencyKey?: OperationParameter<operations["users_create"], "header", "Idempotency-Key">;
  acceptLanguage?: OperationParameter<operations["users_create"], "header", "Accept-Language">;
  body: OperationBody<operations["users_create"]>;
  request?: RequestControls;
}

export type UsersCreateResponse = OperationResult<operations["users_create"]>;

export interface UsersGetOptions {
  id: OperationParameter<operations["users_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<operations["users_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type UsersGetResponse = OperationResult<operations["users_retrieve"]>;

export interface UsersUpdateOptions {
  id: OperationParameter<operations["users_partial_update"], "path", "id">;
  ifMatch?: OperationParameter<operations["users_partial_update"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<
    operations["users_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["users_partial_update"]>;
  request?: RequestControls;
}

export type UsersUpdateResponse = OperationResult<operations["users_partial_update"]>;

export interface UsersDeleteOptions {
  id: OperationParameter<operations["users_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["users_destroy"], "header", "Idempotency-Key">;
  ifMatch?: OperationParameter<operations["users_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["users_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type UsersDeleteResponse = OperationResult<operations["users_destroy"]>;

export interface UsersAddDataOptions {
  id: OperationParameter<operations["users_data_add_create"], "path", "id">;
  idempotencyKey?: OperationParameter<
    operations["users_data_add_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["users_data_add_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["users_data_add_create"]>;
  request?: RequestControls;
}

export type UsersAddDataResponse = OperationResult<operations["users_data_add_create"]>;

export interface UsersSubtractDataOptions {
  id: OperationParameter<operations["users_data_subtract_create"], "path", "id">;
  idempotencyKey?: OperationParameter<
    operations["users_data_subtract_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["users_data_subtract_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["users_data_subtract_create"]>;
  request?: RequestControls;
}

export type UsersSubtractDataResponse = OperationResult<operations["users_data_subtract_create"]>;

export interface UsersResetDataOptions {
  id: OperationParameter<operations["users_data_reset_create"], "path", "id">;
  idempotencyKey?: OperationParameter<
    operations["users_data_reset_create"],
    "header",
    "Idempotency-Key"
  >;
  acceptLanguage?: OperationParameter<
    operations["users_data_reset_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["users_data_reset_create"]>;
  request?: RequestControls;
}

export type UsersResetDataResponse = OperationResult<operations["users_data_reset_create"]>;

export interface UsersListOrdersOptions {
  email?: OperationParameter<operations["users_orders_list"], "query", "email">;
  idPath: OperationParameter<operations["users_orders_list"], "path", "id">;
  idQuery?: OperationParameter<operations["users_orders_list"], "query", "id">;
  limit?: OperationParameter<operations["users_orders_list"], "query", "limit">;
  offset?: OperationParameter<operations["users_orders_list"], "query", "offset">;
  ordering?: OperationParameter<operations["users_orders_list"], "query", "ordering">;
  username?: OperationParameter<operations["users_orders_list"], "query", "username">;
  acceptLanguage?: OperationParameter<operations["users_orders_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type UsersListOrdersResponse = OperationResult<operations["users_orders_list"]>;

export interface UsersResetPasswordOptions {
  id: OperationParameter<operations["users_password_create"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["users_password_create"],
    "header",
    "Accept-Language"
  >;
  body: OperationBody<operations["users_password_create"]>;
  request?: RequestControls;
}

export type UsersResetPasswordResponse = OperationResult<operations["users_password_create"]>;

export interface UsersSetConnectionLimitOptions {
  id: OperationParameter<operations["users_package_connection_limit_update"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["users_package_connection_limit_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["users_package_connection_limit_update"]>;
  request?: RequestControls;
}

export type UsersSetConnectionLimitResponse = OperationResult<
  operations["users_package_connection_limit_update"]
>;

export class UsersResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List users in the current account */
  async list(options: UsersListOptions = {}): Promise<UsersListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List users in the current account; include response metadata. */
  async listWithResponse(options: UsersListOptions = {}): Promise<ApiResponse<UsersListResponse>> {
    return this.#client._callWithResponse<UsersListResponse>(
      {
        operationId: "users_list",
        method: "GET",
        path: "/users",
      },
      {
        query: {
          email: options.email,
          id: options.id,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          package__id: options.packageId,
          search: options.search,
          username: options.username,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a customer account */
  async create(options: UsersCreateOptions): Promise<UsersCreateResponse> {
    return (await this.createWithResponse(options)).data;
  }

  /** Create a customer account; include response metadata. */
  async createWithResponse(options: UsersCreateOptions): Promise<ApiResponse<UsersCreateResponse>> {
    return this.#client._callWithResponse<UsersCreateResponse>(
      {
        operationId: "users_create",
        method: "POST",
        path: "/users",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a user */
  async get(options: UsersGetOptions): Promise<UsersGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get a user; include response metadata. */
  async getWithResponse(options: UsersGetOptions): Promise<ApiResponse<UsersGetResponse>> {
    return this.#client._callWithResponse<UsersGetResponse>(
      {
        operationId: "users_retrieve",
        method: "GET",
        path: "/users/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Update a user */
  async update(options: UsersUpdateOptions): Promise<UsersUpdateResponse> {
    return (await this.updateWithResponse(options)).data;
  }

  /** Update a user; include response metadata. */
  async updateWithResponse(options: UsersUpdateOptions): Promise<ApiResponse<UsersUpdateResponse>> {
    return this.#client._callWithResponse<UsersUpdateResponse>(
      {
        operationId: "users_partial_update",
        method: "PATCH",
        path: "/users/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete a user */
  async delete(options: UsersDeleteOptions): Promise<UsersDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete a user; include response metadata. */
  async deleteWithResponse(options: UsersDeleteOptions): Promise<ApiResponse<UsersDeleteResponse>> {
    return this.#client._callWithResponse<UsersDeleteResponse>(
      {
        operationId: "users_destroy",
        method: "DELETE",
        path: "/users/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Add data to a managed user order */
  async addData(options: UsersAddDataOptions): Promise<UsersAddDataResponse> {
    return (await this.addDataWithResponse(options)).data;
  }

  /** Add data to a managed user order; include response metadata. */
  async addDataWithResponse(
    options: UsersAddDataOptions,
  ): Promise<ApiResponse<UsersAddDataResponse>> {
    return this.#client._callWithResponse<UsersAddDataResponse>(
      {
        operationId: "users_data_add_create",
        method: "POST",
        path: "/users/{id}/data/add",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Subtract data from a managed user order */
  async subtractData(options: UsersSubtractDataOptions): Promise<UsersSubtractDataResponse> {
    return (await this.subtractDataWithResponse(options)).data;
  }

  /** Subtract data from a managed user order; include response metadata. */
  async subtractDataWithResponse(
    options: UsersSubtractDataOptions,
  ): Promise<ApiResponse<UsersSubtractDataResponse>> {
    return this.#client._callWithResponse<UsersSubtractDataResponse>(
      {
        operationId: "users_data_subtract_create",
        method: "POST",
        path: "/users/{id}/data/subtract",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Reset a user's remaining data */
  async resetData(options: UsersResetDataOptions): Promise<UsersResetDataResponse> {
    return (await this.resetDataWithResponse(options)).data;
  }

  /** Reset a user's remaining data; include response metadata. */
  async resetDataWithResponse(
    options: UsersResetDataOptions,
  ): Promise<ApiResponse<UsersResetDataResponse>> {
    return this.#client._callWithResponse<UsersResetDataResponse>(
      {
        operationId: "users_data_reset_create",
        method: "POST",
        path: "/users/{id}/data/reset",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** List a sub-user's orders */
  async listOrders(options: UsersListOrdersOptions): Promise<UsersListOrdersResponse> {
    return (await this.listOrdersWithResponse(options)).data;
  }

  /** List a sub-user's orders; include response metadata. */
  async listOrdersWithResponse(
    options: UsersListOrdersOptions,
  ): Promise<ApiResponse<UsersListOrdersResponse>> {
    return this.#client._callWithResponse<UsersListOrdersResponse>(
      {
        operationId: "users_orders_list",
        method: "GET",
        path: "/users/{id}/orders",
      },
      {
        path: {
          id: options.idPath,
        },
        query: {
          email: options.email,
          id: options.idQuery,
          limit: options.limit,
          offset: options.offset,
          ordering: options.ordering,
          username: options.username,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Rotate a sub-user proxy password */
  async resetPassword(options: UsersResetPasswordOptions): Promise<UsersResetPasswordResponse> {
    return (await this.resetPasswordWithResponse(options)).data;
  }

  /** Rotate a sub-user proxy password; include response metadata. */
  async resetPasswordWithResponse(
    options: UsersResetPasswordOptions,
  ): Promise<ApiResponse<UsersResetPasswordResponse>> {
    return this.#client._callWithResponse<UsersResetPasswordResponse>(
      {
        operationId: "users_password_create",
        method: "POST",
        path: "/users/{id}/password",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Set a managed user's package connection limit */
  async setConnectionLimit(
    options: UsersSetConnectionLimitOptions,
  ): Promise<UsersSetConnectionLimitResponse> {
    return (await this.setConnectionLimitWithResponse(options)).data;
  }

  /** Set a managed user's package connection limit; include response metadata. */
  async setConnectionLimitWithResponse(
    options: UsersSetConnectionLimitOptions,
  ): Promise<ApiResponse<UsersSetConnectionLimitResponse>> {
    return this.#client._callWithResponse<UsersSetConnectionLimitResponse>(
      {
        operationId: "users_package_connection_limit_update",
        method: "PATCH",
        path: "/users/{id}/connection-limit",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface WebhooksListOptions {
  limit?: OperationParameter<operations["webhooks_list"], "query", "limit">;
  offset?: OperationParameter<operations["webhooks_list"], "query", "offset">;
  acceptLanguage?: OperationParameter<operations["webhooks_list"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type WebhooksListResponse = OperationResult<operations["webhooks_list"]>;

export interface WebhooksCreateOptions {
  idempotencyKey?: OperationParameter<operations["webhooks_create"], "header", "Idempotency-Key">;
  acceptLanguage?: OperationParameter<operations["webhooks_create"], "header", "Accept-Language">;
  body: OperationBody<operations["webhooks_create"]>;
  request?: RequestControls;
}

export type WebhooksCreateResponse = OperationResult<operations["webhooks_create"]>;

export interface WebhooksGetOptions {
  id: OperationParameter<operations["webhooks_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<operations["webhooks_retrieve"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type WebhooksGetResponse = OperationResult<operations["webhooks_retrieve"]>;

export interface WebhooksDeleteOptions {
  id: OperationParameter<operations["webhooks_destroy"], "path", "id">;
  idempotencyKey?: OperationParameter<operations["webhooks_destroy"], "header", "Idempotency-Key">;
  ifMatch?: OperationParameter<operations["webhooks_destroy"], "header", "If-Match">;
  acceptLanguage?: OperationParameter<operations["webhooks_destroy"], "header", "Accept-Language">;
  request?: RequestControls;
}

export type WebhooksDeleteResponse = OperationResult<operations["webhooks_destroy"]>;

export interface WebhooksGetStaticEventsOptions {
  id: OperationParameter<operations["webhooks_static_events_retrieve"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["webhooks_static_events_retrieve"],
    "header",
    "Accept-Language"
  >;
  request?: RequestControls;
}

export type WebhooksGetStaticEventsResponse = OperationResult<
  operations["webhooks_static_events_retrieve"]
>;

export interface WebhooksSetStaticEventsOptions {
  id: OperationParameter<operations["webhooks_static_events_partial_update"], "path", "id">;
  acceptLanguage?: OperationParameter<
    operations["webhooks_static_events_partial_update"],
    "header",
    "Accept-Language"
  >;
  body?: OperationBody<operations["webhooks_static_events_partial_update"]>;
  request?: RequestControls;
}

export type WebhooksSetStaticEventsResponse = OperationResult<
  operations["webhooks_static_events_partial_update"]
>;

export class WebhooksResource {
  readonly #client: ResourceClient;

  constructor(client: ResourceClient) {
    this.#client = client;
  }

  /** List customer webhooks */
  async list(options: WebhooksListOptions = {}): Promise<WebhooksListResponse> {
    return (await this.listWithResponse(options)).data;
  }

  /** List customer webhooks; include response metadata. */
  async listWithResponse(
    options: WebhooksListOptions = {},
  ): Promise<ApiResponse<WebhooksListResponse>> {
    return this.#client._callWithResponse<WebhooksListResponse>(
      {
        operationId: "webhooks_list",
        method: "GET",
        path: "/webhooks",
      },
      {
        query: {
          limit: options.limit,
          offset: options.offset,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Create a customer webhook */
  async create(options: WebhooksCreateOptions): Promise<WebhooksCreateResponse> {
    return (await this.createWithResponse(options)).data;
  }

  /** Create a customer webhook; include response metadata. */
  async createWithResponse(
    options: WebhooksCreateOptions,
  ): Promise<ApiResponse<WebhooksCreateResponse>> {
    return this.#client._callWithResponse<WebhooksCreateResponse>(
      {
        operationId: "webhooks_create",
        method: "POST",
        path: "/webhooks",
        idempotent: true,
      },
      {
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "Accept-Language": options.acceptLanguage,
        },
        body: options.body,
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Get a customer webhook */
  async get(options: WebhooksGetOptions): Promise<WebhooksGetResponse> {
    return (await this.getWithResponse(options)).data;
  }

  /** Get a customer webhook; include response metadata. */
  async getWithResponse(options: WebhooksGetOptions): Promise<ApiResponse<WebhooksGetResponse>> {
    return this.#client._callWithResponse<WebhooksGetResponse>(
      {
        operationId: "webhooks_retrieve",
        method: "GET",
        path: "/webhooks/{id}",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Delete a customer webhook */
  async delete(options: WebhooksDeleteOptions): Promise<WebhooksDeleteResponse> {
    return (await this.deleteWithResponse(options)).data;
  }

  /** Delete a customer webhook; include response metadata. */
  async deleteWithResponse(
    options: WebhooksDeleteOptions,
  ): Promise<ApiResponse<WebhooksDeleteResponse>> {
    return this.#client._callWithResponse<WebhooksDeleteResponse>(
      {
        operationId: "webhooks_destroy",
        method: "DELETE",
        path: "/webhooks/{id}",
        idempotent: true,
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Idempotency-Key": options.idempotencyKey,
          "If-Match": options.ifMatch,
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Read static rental event subscriptions */
  async getStaticEvents(
    options: WebhooksGetStaticEventsOptions,
  ): Promise<WebhooksGetStaticEventsResponse> {
    return (await this.getStaticEventsWithResponse(options)).data;
  }

  /** Read static rental event subscriptions; include response metadata. */
  async getStaticEventsWithResponse(
    options: WebhooksGetStaticEventsOptions,
  ): Promise<ApiResponse<WebhooksGetStaticEventsResponse>> {
    return this.#client._callWithResponse<WebhooksGetStaticEventsResponse>(
      {
        operationId: "webhooks_static_events_retrieve",
        method: "GET",
        path: "/webhooks/{id}/static-events",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }

  /** Replace static rental event subscriptions */
  async setStaticEvents(
    options: WebhooksSetStaticEventsOptions,
  ): Promise<WebhooksSetStaticEventsResponse> {
    return (await this.setStaticEventsWithResponse(options)).data;
  }

  /** Replace static rental event subscriptions; include response metadata. */
  async setStaticEventsWithResponse(
    options: WebhooksSetStaticEventsOptions,
  ): Promise<ApiResponse<WebhooksSetStaticEventsResponse>> {
    return this.#client._callWithResponse<WebhooksSetStaticEventsResponse>(
      {
        operationId: "webhooks_static_events_partial_update",
        method: "PATCH",
        path: "/webhooks/{id}/static-events",
      },
      {
        path: {
          id: options.id,
        },
        headers: {
          "Accept-Language": options.acceptLanguage,
        },
        ...(options.body === undefined ? {} : { body: options.body }),
        ...(options.request === undefined ? {} : { request: options.request }),
      },
    );
  }
}

export interface ResourceCollection {
  readonly kyc: KYCResource;
  readonly staticProxies: StaticProxiesResource;
  readonly apiKeys: APIKeysResource;
  readonly affiliates: AffiliatesResource;
  readonly analytics: AnalyticsResource;
  readonly authorization: AuthorizationResource;
  readonly coupons: CouponsResource;
  readonly invoices: InvoicesResource;
  readonly locations: LocationsResource;
  readonly news: NewsResource;
  readonly orders: OrdersResource;
  readonly packages: PackagesResource;
  readonly profile: ProfileResource;
  readonly providers: ProvidersResource;
  readonly proxies: ProxiesResource;
  readonly rewards: RewardsResource;
  readonly settings: SettingsResource;
  readonly telegram: TelegramDashboardResource;
  readonly users: UsersResource;
  readonly webhooks: WebhooksResource;
}

export function createResourceCollection(client: ResourceClient): ResourceCollection {
  return {
    kyc: new KYCResource(client),
    staticProxies: new StaticProxiesResource(client),
    apiKeys: new APIKeysResource(client),
    affiliates: new AffiliatesResource(client),
    analytics: new AnalyticsResource(client),
    authorization: new AuthorizationResource(client),
    coupons: new CouponsResource(client),
    invoices: new InvoicesResource(client),
    locations: new LocationsResource(client),
    news: new NewsResource(client),
    orders: new OrdersResource(client),
    packages: new PackagesResource(client),
    profile: new ProfileResource(client),
    providers: new ProvidersResource(client),
    proxies: new ProxiesResource(client),
    rewards: new RewardsResource(client),
    settings: new SettingsResource(client),
    telegram: new TelegramDashboardResource(client),
    users: new UsersResource(client),
    webhooks: new WebhooksResource(client),
  };
}
