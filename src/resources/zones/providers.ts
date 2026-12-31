// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ZonesAPI from './zones';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Providers extends APIResource {
  /**
   * Creates a new Provider - a system that supplies access to Resources and allows
   * actors to authenticate
   */
  create(zoneID: string, body: ProviderCreateParams, options?: RequestOptions): APIPromise<Provider> {
    return this._client.post(path`/zones/${zoneID}/providers`, { body, ...options });
  }

  /**
   * Returns details of a specific Provider by ID
   */
  retrieve(id: string, params: ProviderRetrieveParams, options?: RequestOptions): APIPromise<Provider> {
    const { zoneId } = params;
    return this._client.get(path`/zones/${zoneId}/providers/${id}`, options);
  }

  /**
   * Updates a Provider's configuration and metadata
   */
  update(id: string, params: ProviderUpdateParams, options?: RequestOptions): APIPromise<Provider> {
    const { zoneId, ...body } = params;
    return this._client.patch(path`/zones/${zoneId}/providers/${id}`, { body, ...options });
  }

  /**
   * Returns a paginated list of providers in the specified zone. Use cursor
   * pagination via `after`/`before`. Sort: comma-separated field list; prefix with
   * `-` for descending. Use `expand[]=total_count` to include the matching row
   * count. Filter by exact slug via `filter[slug]`, exact identifier via
   * `filter[identifier]` and provider type via `filter[type]`. Search via
   * `query[name]` / `query[identifier]` / `query[]` (substring match, OR'd across
   * repeated values). `query[]` matches against name and identifier. Pass
   * `filter[id]` (repeatable, max 100) to restrict results to a known set of
   * provider IDs — mutually exclusive with `after`/`before` (returns 400 if
   * combined). When `filter[id]` is set, `limit` is ignored and the response
   * contains every requested provider that exists in the zone, in a single page.
   * Unknown or malformed IDs are silently omitted.
   */
  list(
    zoneID: string,
    query: ProviderListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ProviderListResponse> {
    return this._client.get(path`/zones/${zoneID}/providers`, { query, ...options });
  }

  /**
   * Permanently deletes a provider
   */
  delete(id: string, params: ProviderDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId } = params;
    return this._client.delete(path`/zones/${zoneId}/providers/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Runs on-demand OIDC connection checks (issuer reachability, metadata retrieval,
   * endpoint consistency, authorization endpoint reachability, and a demonstration
   * client_credentials exchange) against the provider and returns a per-check
   * result. Results are not persisted.
   */
  validate(
    id: string,
    params: ProviderValidateParams,
    options?: RequestOptions,
  ): APIPromise<ValidationResult> {
    const { zoneId } = params;
    return this._client.post(path`/zones/${zoneId}/providers/${id}/validate`, options);
  }
}

/**
 * A Provider is a system that supplies access to Resources and allows actors
 * (Users or Applications) to authenticate.
 */
export interface Provider {
  /**
   * Unique identifier of the provider
   */
  id: string;

  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * User specified identifier, unique within the zone
   */
  identifier: string;

  /**
   * Human-readable name
   */
  name: string;

  /**
   * Organization that owns this provider
   */
  organization_id: string;

  /**
   * Who owns this provider. Platform-owned providers cannot be modified via API.
   */
  owner_type: 'platform' | 'customer';

  /**
   * URL-safe identifier, unique within the zone
   */
  slug: string;

  /**
   * Entity update timestamp
   */
  updated_at: string;

  /**
   * Zone this provider belongs to
   */
  zone_id: string;

  /**
   * OAuth 2.0 client identifier
   */
  client_id?: string | null;

  /**
   * Indicates whether a client secret is configured
   */
  client_secret_set?: boolean;

  /**
   * Human-readable description
   */
  description?: string | null;

  /**
   * Provider metadata
   */
  metadata?: Provider.Metadata | null;

  /**
   * Protocol-specific configuration
   */
  protocols?: Provider.Protocols | null;

  type?: 'external' | 'keycard-vault' | 'keycard-sts';
}

export namespace Provider {
  /**
   * Provider metadata
   */
  export interface Metadata {
    /**
     * Icon URL
     */
    icon_url?: string;
  }

  /**
   * Protocol-specific configuration
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration
     */
    oauth2?: Protocols.Oauth2 | null;

    /**
     * OpenID Connect protocol configuration
     */
    openid?: Protocols.Openid | null;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration
     */
    export interface Oauth2 {
      /**
       * OIDC issuer URL used for discovery and token validation.
       */
      issuer: string;

      authorization_endpoint?: string | null;

      /**
       * Custom query parameters appended to authorization redirect URLs. Use for
       * non-standard providers (e.g. Google prompt=consent, access_type=offline).
       */
      authorization_parameters?: { [key: string]: string } | null;

      /**
       * Whether to include the resource parameter in authorization requests.
       */
      authorization_resource_enabled?: boolean | null;

      /**
       * The resource parameter value to include in authorization requests. Defaults to
       * "resource" when authorization_resource_enabled is true.
       */
      authorization_resource_parameter?: string | null;

      code_challenge_methods_supported?: Array<string> | null;

      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      jwks?: Oauth2.Jwks | null;

      jwks_uri?: string | null;

      registration_endpoint?: string | null;

      /**
       * The query parameter name for scopes in authorization requests. Defaults to
       * "scope". Slack v2 uses "user_scope".
       */
      scope_parameter?: string | null;

      /**
       * The separator character for scope values. Defaults to " " (space). Slack v2 uses
       * ",".
       */
      scope_separator?: string | null;

      scopes_supported?: Array<string> | null;

      token_endpoint?: string | null;

      /**
       * Client authentication methods supported by the token endpoint.
       */
      token_endpoint_auth_methods_supported?: Array<string>;

      /**
       * Dot-separated path to the access token in the token response body. Defaults to
       * "access_token". Slack v2 uses "authed_user.access_token".
       */
      token_response_access_token_pointer?: string | null;
    }

    export namespace Oauth2 {
      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      export interface Jwks {
        keys: Array<Jwks.Key>;
      }

      export namespace Jwks {
        /**
         * A public JSON Web Key (RFC 7517). Members beyond those listed, such as n and e,
         * or crv, x and y, are kept as given. Private key material is rejected.
         */
        export interface Key {
          /**
           * Key ID, unique within the set.
           */
          kid: string;

          /**
           * Key type: "RSA", or "EC" on P-256, P-384 or P-521.
           */
          kty: string;

          /**
           * Algorithm the key verifies: RS256 for RSA, ES256, ES384 or ES512 for EC on the
           * matching curve.
           */
          alg?: string;

          /**
           * Public key use. Must be "sig" when set.
           */
          use?: string;

          [k: string]: unknown;
        }
      }
    }

    /**
     * OpenID Connect protocol configuration
     */
    export interface Openid {
      /**
       * Additional OIDC scopes to request from this provider during authentication (e.g.
       * "groups"). Merged with the default scopes (openid, profile, email).
       */
      scopes?: Array<string> | null;

      /**
       * When true, logging out of the zone propagates the logout to this provider's
       * end_session_endpoint (RP-initiated logout). Defaults to false.
       */
      single_logout_enabled?: boolean | null;

      /**
       * Name of a top-level string claim in this provider's ID Token to use as the user
       * identifier on user creation. When not set, the user's Keycard ID is used.
       */
      user_identifier_claim?: string | null;

      userinfo_endpoint?: string | null;
    }
  }
}

/**
 * Result of running the provider OIDC connection checks on demand. Not persisted.
 */
export interface ValidationResult {
  /**
   * Per-check results, in execution order
   */
  checks: Array<ValidationResult.Check>;

  /**
   * Provider that was validated
   */
  provider_id: string;

  /**
   * Overall outcome. `fail` when any individual check failed; skipped checks do not
   * fail the run.
   */
  status: 'pass' | 'fail';

  /**
   * When the validation run completed
   */
  validated_at: string;
}

export namespace ValidationResult {
  /**
   * Result of a single provider validation check
   */
  export interface Check {
    /**
     * Identifier of an individual provider validation check
     */
    check:
      | 'issuer_reachability'
      | 'metadata_retrieval'
      | 'endpoint_consistency'
      | 'authorization_endpoint_reachability'
      | 'credential_exchange';

    /**
     * Outcome of a single check. `pass`/`fail` mean the check ran.
     * `skipped_with_reason` means it could not run because a prerequisite is missing
     * on our side (e.g. no credential stored). `not_applicable` means the check does
     * not apply to this provider class (e.g. a login-flow-only provider that does not
     * advertise the `client_credentials` grant) — render as a neutral state, distinct
     * from a failure. Neither `skipped_with_reason` nor `not_applicable` fails the
     * overall run.
     */
    status: 'pass' | 'fail' | 'skipped_with_reason' | 'not_applicable';

    /**
     * Human-readable explanation, present on `fail`, `skipped_with_reason`, and
     * `not_applicable`.
     */
    detail?: string;
  }
}

export interface ProviderListResponse {
  items: Array<Provider>;

  /**
   * @deprecated Pagination information
   */
  page_info: ZonesAPI.PageInfoPagination;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: ProviderListResponse.Pagination;
}

export namespace ProviderListResponse {
  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  export interface Pagination {
    /**
     * An opaque cursor used for paginating through a list of results
     */
    after_cursor: string | null;

    /**
     * An opaque cursor used for paginating through a list of results
     */
    before_cursor: string | null;

    /**
     * Total number of items across all pages. Only present when the request includes
     * ?expand[]=total_count.
     */
    total_count?: number;
  }
}

export interface ProviderCreateParams {
  /**
   * User specified identifier, unique within the zone. Must not contain HTML tags
   * (e.g. `<script>`, `<div>`) or control characters.
   */
  identifier: string;

  /**
   * Human-readable name. Must not contain HTML tags (e.g. `<script>`, `<div>`) or
   * control characters.
   */
  name: string;

  /**
   * OAuth 2.0 client identifier
   */
  client_id?: string;

  /**
   * OAuth 2.0 client secret (will be encrypted and stored securely)
   */
  client_secret?: string;

  /**
   * Human-readable description. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  description?: string | null;

  /**
   * Provider metadata
   */
  metadata?: ProviderCreateParams.Metadata;

  /**
   * Protocol-specific configuration for provider creation
   */
  protocols?: ProviderCreateParams.Protocols;
}

export namespace ProviderCreateParams {
  /**
   * Provider metadata
   */
  export interface Metadata {
    /**
     * Icon URL
     */
    icon_url?: string;
  }

  /**
   * Protocol-specific configuration for provider creation
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration for provider creation
     */
    oauth2?: Protocols.Oauth2;

    /**
     * OpenID Connect protocol configuration for provider creation
     */
    openid?: Protocols.Openid;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration for provider creation
     */
    export interface Oauth2 {
      authorization_endpoint?: string;

      /**
       * Custom query parameters appended to authorization redirect URLs. Use for
       * non-standard providers (e.g. Google prompt=consent, access_type=offline).
       */
      authorization_parameters?: { [key: string]: string };

      /**
       * Whether to include the resource parameter in authorization requests.
       */
      authorization_resource_enabled?: boolean;

      /**
       * The resource parameter value to include in authorization requests. Defaults to
       * "resource" when authorization_resource_enabled is true.
       */
      authorization_resource_parameter?: string;

      code_challenge_methods_supported?: Array<string>;

      /**
       * OIDC issuer URL for discovery and token validation. When omitted, the provider
       * identifier is used as the issuer. New clients should always set this explicitly.
       */
      issuer?: string;

      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      jwks?: Oauth2.Jwks | null;

      jwks_uri?: string;

      registration_endpoint?: string;

      /**
       * The query parameter name for scopes in authorization requests. Defaults to
       * "scope". Slack v2 uses "user_scope".
       */
      scope_parameter?: string;

      /**
       * The separator character for scope values. Defaults to " " (space). Slack v2 uses
       * ",".
       */
      scope_separator?: string;

      scopes_supported?: Array<string>;

      token_endpoint?: string;

      /**
       * Client authentication methods supported by the token endpoint.
       */
      token_endpoint_auth_methods_supported?: Array<
        | 'none'
        | 'client_secret_post'
        | 'client_secret_basic'
        | 'client_secret_jwt'
        | 'private_key_jwt'
        | 'tls_client_auth'
        | 'self_signed_tls_client_auth'
      >;

      /**
       * Dot-separated path to the access token in the token response body. Defaults to
       * "access_token". Slack v2 uses "authed_user.access_token".
       */
      token_response_access_token_pointer?: string;
    }

    export namespace Oauth2 {
      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      export interface Jwks {
        keys: Array<Jwks.Key>;
      }

      export namespace Jwks {
        /**
         * A public JSON Web Key (RFC 7517). Members beyond those listed, such as n and e,
         * or crv, x and y, are kept as given. Private key material is rejected.
         */
        export interface Key {
          /**
           * Key ID, unique within the set.
           */
          kid: string;

          /**
           * Key type: "RSA", or "EC" on P-256, P-384 or P-521.
           */
          kty: string;

          /**
           * Algorithm the key verifies: RS256 for RSA, ES256, ES384 or ES512 for EC on the
           * matching curve.
           */
          alg?: string;

          /**
           * Public key use. Must be "sig" when set.
           */
          use?: string;

          [k: string]: unknown;
        }
      }
    }

    /**
     * OpenID Connect protocol configuration for provider creation
     */
    export interface Openid {
      /**
       * Additional OIDC scopes to request from this provider during authentication (e.g.
       * "groups"). Merged with the default scopes (openid, profile, email).
       */
      scopes?: Array<string>;

      /**
       * When true, logging out of the zone propagates the logout to this provider's
       * end_session_endpoint (RP-initiated logout). Defaults to false.
       */
      single_logout_enabled?: boolean;

      /**
       * Name of a top-level string claim in this provider's ID Token to use as the user
       * identifier on user creation. When not set, the user's Keycard ID is used.
       */
      user_identifier_claim?: string;

      userinfo_endpoint?: string;
    }
  }
}

export interface ProviderRetrieveParams {
  zoneId: string;
}

export interface ProviderUpdateParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Body param: OAuth 2.0 client identifier. Set to null to remove.
   */
  client_id?: string | null;

  /**
   * Body param: OAuth 2.0 client secret (will be encrypted and stored securely). Set
   * to null to remove.
   */
  client_secret?: string | null;

  /**
   * Body param: Human-readable description. Must not contain HTML tags (e.g.
   * `<script>`, `<div>`) or control characters.
   */
  description?: string | null;

  /**
   * Body param: User specified identifier, unique within the zone. Must not contain
   * HTML tags (e.g. `<script>`, `<div>`) or control characters.
   */
  identifier?: string;

  /**
   * Body param: Provider metadata. Set to null to remove all metadata.
   */
  metadata?: ProviderUpdateParams.Metadata | null;

  /**
   * Body param: Human-readable name. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  name?: string;

  /**
   * Body param: Protocol-specific configuration. Set to null to remove all
   * protocols.
   */
  protocols?: ProviderUpdateParams.Protocols | null;
}

export namespace ProviderUpdateParams {
  /**
   * Provider metadata. Set to null to remove all metadata.
   */
  export interface Metadata {
    /**
     * Icon URL (set to null to unset)
     */
    icon_url?: string | null;
  }

  /**
   * Protocol-specific configuration. Set to null to remove all protocols.
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration. Set to null to remove all OAuth2 config.
     */
    oauth2?: Protocols.Oauth2 | null;

    /**
     * OpenID Connect protocol configuration. Set to null to remove all OpenID config.
     */
    openid?: Protocols.Openid | null;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration. Set to null to remove all OAuth2 config.
     */
    export interface Oauth2 {
      authorization_endpoint?: string | null;

      /**
       * Custom query parameters appended to authorization redirect URLs. Set to null to
       * unset.
       */
      authorization_parameters?: { [key: string]: string } | null;

      /**
       * Whether to include the resource parameter in authorization requests. Set to null
       * to unset.
       */
      authorization_resource_enabled?: boolean | null;

      /**
       * The resource parameter value to include in authorization requests. Defaults to
       * "resource" when authorization_resource_enabled is true. Set to null to unset.
       */
      authorization_resource_parameter?: string | null;

      code_challenge_methods_supported?: Array<string> | null;

      /**
       * OIDC issuer URL for discovery and token validation. Cannot be set to null.
       */
      issuer?: string;

      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      jwks?: Oauth2.Jwks | null;

      jwks_uri?: string | null;

      registration_endpoint?: string | null;

      /**
       * The query parameter name for scopes in authorization requests. Defaults to
       * "scope". Set to null to unset.
       */
      scope_parameter?: string | null;

      /**
       * The separator character for scope values. Defaults to " " (space). Set to null
       * to unset.
       */
      scope_separator?: string | null;

      scopes_supported?: Array<string> | null;

      token_endpoint?: string | null;

      /**
       * Client authentication methods supported by the token endpoint.
       */
      token_endpoint_auth_methods_supported?: Array<
        | 'none'
        | 'client_secret_post'
        | 'client_secret_basic'
        | 'client_secret_jwt'
        | 'private_key_jwt'
        | 'tls_client_auth'
        | 'self_signed_tls_client_auth'
      > | null;

      /**
       * Dot-separated path to the access token in the token response body. Defaults to
       * "access_token". Set to null to unset.
       */
      token_response_access_token_pointer?: string | null;
    }

    export namespace Oauth2 {
      /**
       * Inline JSON Web Key Set (RFC 7517) used to verify the provider's tokens instead
       * of fetching jwks_uri or discovery, for issuers Keycard can't reach, such as a
       * local Kubernetes cluster. Mutually exclusive with jwks_uri. Keys stay trusted
       * until removed, so add a rotated key before the issuer signs with it.
       */
      export interface Jwks {
        keys: Array<Jwks.Key>;
      }

      export namespace Jwks {
        /**
         * A public JSON Web Key (RFC 7517). Members beyond those listed, such as n and e,
         * or crv, x and y, are kept as given. Private key material is rejected.
         */
        export interface Key {
          /**
           * Key ID, unique within the set.
           */
          kid: string;

          /**
           * Key type: "RSA", or "EC" on P-256, P-384 or P-521.
           */
          kty: string;

          /**
           * Algorithm the key verifies: RS256 for RSA, ES256, ES384 or ES512 for EC on the
           * matching curve.
           */
          alg?: string;

          /**
           * Public key use. Must be "sig" when set.
           */
          use?: string;

          [k: string]: unknown;
        }
      }
    }

    /**
     * OpenID Connect protocol configuration. Set to null to remove all OpenID config.
     */
    export interface Openid {
      /**
       * Additional OIDC scopes to request from this provider during authentication (e.g.
       * "groups"). Merged with the default scopes (openid, profile, email). Set to null
       * to clear.
       */
      scopes?: Array<string> | null;

      /**
       * When true, logging out of the zone propagates the logout to this provider's
       * end_session_endpoint (RP-initiated logout). Defaults to false.
       */
      single_logout_enabled?: boolean | null;

      /**
       * Name of a top-level string claim in this provider's ID Token to use as the user
       * identifier on user creation. Set to null to revert to default. Changing this
       * value does not affect existing users.
       */
      user_identifier_claim?: string | null;

      userinfo_endpoint?: string | null;
    }
  }
}

export interface ProviderListParams {
  /**
   * Cursor for forward pagination
   */
  after?: string;

  /**
   * Cursor for backward pagination
   */
  before?: string;

  cursor?: string;

  'expand[]'?: 'total_count' | Array<'total_count'>;

  /**
   * Restrict results to providers with this ID. Repeatable, max 100. Mutually
   * exclusive with after/before.
   */
  'filter[id]'?: string | Array<string>;

  /**
   * Filter by exact provider identifier
   */
  'filter[identifier]'?: string | Array<string>;

  /**
   * Filter by exact provider slug
   */
  'filter[slug]'?: string | Array<string>;

  /**
   * Filter by provider type
   */
  'filter[type]'?:
    | 'external'
    | 'keycard-vault'
    | 'keycard-sts'
    | Array<'external' | 'keycard-vault' | 'keycard-sts'>;

  identifier?: string;

  /**
   * Maximum number of items to return
   */
  limit?: number;

  /**
   * Search across name and identifier (substring match)
   */
  'query[]'?: string | Array<string>;

  /**
   * Search by identifier (substring match)
   */
  'query[identifier]'?: string | Array<string>;

  /**
   * Search by name (substring match)
   */
  'query[name]'?: string | Array<string>;

  slug?: string;

  /**
   * Comma-separated sort fields. Prefix with - for descending. Allowed: created_at,
   * name, identifier
   */
  sort?: string;

  type?: 'external' | 'keycard-vault' | 'keycard-sts';
}

export interface ProviderDeleteParams {
  zoneId: string;
}

export interface ProviderValidateParams {
  zoneId: string;
}

export declare namespace Providers {
  export {
    type Provider as Provider,
    type ValidationResult as ValidationResult,
    type ProviderListResponse as ProviderListResponse,
    type ProviderCreateParams as ProviderCreateParams,
    type ProviderRetrieveParams as ProviderRetrieveParams,
    type ProviderUpdateParams as ProviderUpdateParams,
    type ProviderListParams as ProviderListParams,
    type ProviderDeleteParams as ProviderDeleteParams,
    type ProviderValidateParams as ProviderValidateParams,
  };
}
