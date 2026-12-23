// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ApplicationsAPI from './applications/applications';
import * as DependenciesAPI from './applications/dependencies';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Resources extends APIResource {
  /**
   * Creates a new Resource - a system that exposes protected information or
   * functionality requiring authentication
   */
  create(
    zoneID: string,
    body: ResourceCreateParams,
    options?: RequestOptions,
  ): APIPromise<DependenciesAPI.Resource> {
    return this._client.post(path`/zones/${zoneID}/resources`, { body, ...options });
  }

  /**
   * Returns details of a specific Resource by ID. Pass
   * `expand[]=credential_provider` to include its credential provider.
   */
  retrieve(
    id: string,
    params: ResourceRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<DependenciesAPI.Resource> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/resources/${id}`, { query, ...options });
  }

  /**
   * Updates a Resource's configuration and metadata
   */
  update(
    id: string,
    params: ResourceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<DependenciesAPI.Resource> {
    const { zoneId, ...body } = params;
    return this._client.patch(path`/zones/${zoneId}/resources/${id}`, { body, ...options });
  }

  /**
   * Returns a paginated list of resources in the specified zone. Use cursor
   * pagination via `after`/`before`, and `expand[]=total_count` to include the
   * matching row count. Pass `expand[]=credential_provider` to include each
   * resource's credential provider. Filter by exact identifier via
   * `filter[identifier]`. Filter by trait via `filter[traits]` (repeated params are
   * OR'd) or `filter[traits][all]` (contains-all). The scalar `identifier` query
   * parameter is a backward-compatible alias for `filter[identifier]`: exact match
   * on a single value, folded into the same exact-match identifier filter.
   */
  list(
    zoneID: string,
    query: ResourceListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ResourceListResponse> {
    return this._client.get(path`/zones/${zoneID}/resources`, { query, ...options });
  }

  /**
   * Permanently deletes a Resource
   */
  delete(id: string, params: ResourceDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId } = params;
    return this._client.delete(path`/zones/${zoneId}/resources/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface ResourceListResponse {
  items: Array<DependenciesAPI.Resource>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: ResourceListResponse.Pagination;
}

export namespace ResourceListResponse {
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

export interface ResourceCreateParams {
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
   * ID of the application that provides this resource
   */
  application_id?: string;

  /**
   * The expected type of client for this credential. Native clients must use
   * localhost URLs for redirect_uris or URIs with custom schemes. Web clients must
   * use https URLs and must not use localhost as the hostname.
   */
  application_type?: 'native' | 'web';

  /**
   * Credential lifetime override in seconds. When set, overrides the default
   * credential lifetime for this resource.
   */
  credential_lifetime_seconds?: number;

  /**
   * How the resource's API takes a vault credential that cannot go out as `Bearer`
   * or `Basic`. `type` is `keycard-api-key` for an API key or `keycard-password` for
   * a username and password. Token exchange reads it only when the resource's
   * credential provider has type `keycard-vault`. Without it, the credential
   * provider or the vault secret's type decides the token type.
   */
  credential_placement?:
    | ResourceCreateParams.IamResourceAPIKeyPlacement
    | ResourceCreateParams.IamResourcePasswordPlacement;

  /**
   * ID of the credential provider to associate with the resource
   */
  credential_provider_id?: string;

  /**
   * Human-readable description. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  description?: string | null;

  /**
   * JWT header type for credentials minted by the zone issuer. Null uses the default
   * (at+jwt).
   */
  jwt_typ?: 'at+jwt' | 'JWT' | null;

  /**
   * Entity metadata
   */
  metadata?: ApplicationsAPI.Metadata;

  /**
   * When true, the resource identifier is treated as a URI prefix and protects all
   * URLs that share the identifier as a prefix. Defaults to false: resources only
   * match by exact identifier unless explicitly enabled.
   */
  prefix?: boolean;

  /**
   * Scopes supported by the resource
   */
  scopes?: Array<string>;
}

export namespace ResourceCreateParams {
  /**
   * How a client presents an API key. Token exchange returns it as `method` with the
   * `Keycard-API-Key` token type, and leaves out `type`. A request with any other
   * member fails with a 400.
   */
  export interface IamResourceAPIKeyPlacement {
    /**
     * Where the client presents the key. `header`, `query` and `cookie` send it under
     * `name`. `scheme` sends `Authorization: <name> <key>`. `query` is a last resort,
     * because URLs end up in logs.
     */
    in: 'header' | 'query' | 'cookie' | 'scheme';

    /**
     * The name of the header, query parameter, cookie or authentication scheme, as an
     * RFC 9110 `token` (§5.6.2): letters, digits and the symbols ! # $ % & ' \* + - .
     * ^ \_ | ~ and the backtick. Header names (RFC 9110 §5.1), authentication schemes
     * (§11.1) and cookie names (RFC 6265 §4.1.1) are tokens by definition. A query
     * parameter name has no grammar of its own (RFC 3986 §3.4), so IAM holds it to the
     * same set. Clients percent-encode it like any query parameter name. With
     * `in: header`, it cannot be a header the client or a proxy sets itself: a
     * forbidden request header of the Fetch standard, such as `Host`,
     * `Content-Length`, `Cookie` or `Origin`, or a name starting `Proxy-` or `Sec-`,
     * nor `Forwarded` or a name starting `X-Forwarded-`. Names match in any case.
     */
    name: string;

    /**
     * Token exchange issues the key as `Keycard-API-Key`.
     */
    type: 'keycard-api-key';

    /**
     * Only with `in: scheme`: the parameter that holds the key, sent as
     * `Authorization: <name> <scheme_parameter>=<key>`. An authentication parameter
     * name, so an RFC 9110 `token` (§11.2).
     */
    scheme_parameter?: string;
  }

  /**
   * How a client presents each value of a username and password, such as a client ID
   * and secret. Token exchange returns it as `method` with the `Keycard-Password`
   * token type, and leaves out `type`. The two values must not share an `in` and a
   * `name`, ignoring case in `name`. A request with any other member fails with
   * a 400.
   */
  export interface IamResourcePasswordPlacement {
    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    password: IamResourcePasswordPlacement.Password;

    /**
     * Token exchange issues the username and password as `Keycard-Password`.
     */
    type: 'keycard-password';

    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    username: IamResourcePasswordPlacement.Username;
  }

  export namespace IamResourcePasswordPlacement {
    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    export interface Password {
      /**
       * Where the client presents the value.
       */
      in: 'header' | 'query';

      /**
       * The name of the header or query parameter, as an RFC 9110 `token` (§5.6.2).
       * Header names are tokens by definition (§5.1). A query parameter name has no
       * grammar of its own (RFC 3986 §3.4), so IAM holds it to the same set. Clients
       * percent-encode it like any query parameter name. With `in: header`, it cannot be
       * a header the client or a proxy sets itself: a forbidden request header of the
       * Fetch standard, such as `Host`, `Content-Length`, `Cookie` or `Origin`, or a
       * name starting `Proxy-` or `Sec-`, nor `Forwarded` or a name starting
       * `X-Forwarded-`. Names match in any case.
       */
      name: string;
    }

    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    export interface Username {
      /**
       * Where the client presents the value.
       */
      in: 'header' | 'query';

      /**
       * The name of the header or query parameter, as an RFC 9110 `token` (§5.6.2).
       * Header names are tokens by definition (§5.1). A query parameter name has no
       * grammar of its own (RFC 3986 §3.4), so IAM holds it to the same set. Clients
       * percent-encode it like any query parameter name. With `in: header`, it cannot be
       * a header the client or a proxy sets itself: a forbidden request header of the
       * Fetch standard, such as `Host`, `Content-Length`, `Cookie` or `Origin`, or a
       * name starting `Proxy-` or `Sec-`, nor `Forwarded` or a name starting
       * `X-Forwarded-`. Names match in any case.
       */
      name: string;
    }
  }
}

export interface ResourceRetrieveParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Query param
   */
  'expand[]'?: 'credential_provider' | Array<'credential_provider'>;
}

export interface ResourceUpdateParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Body param: ID of the application that provides this resource (set to null to
   * unset)
   */
  application_id?: string | null;

  /**
   * Body param: The expected type of client for this credential. Native clients must
   * use localhost URLs for redirect_uris or URIs with custom schemes. Web clients
   * must use https URLs and must not use localhost as the hostname.
   */
  application_type?: 'native' | 'web';

  /**
   * Body param: Credential lifetime override in seconds. Set to null to clear the
   * override and use the default.
   */
  credential_lifetime_seconds?: number | null;

  /**
   * Body param: How the resource's API takes a vault credential that cannot go out
   * as `Bearer` or `Basic`. `type` is `keycard-api-key` for an API key or
   * `keycard-password` for a username and password. Token exchange reads it only
   * when the resource's credential provider has type `keycard-vault`. Without it,
   * the credential provider or the vault secret's type decides the token type.
   */
  credential_placement?:
    | ResourceUpdateParams.IamResourceAPIKeyPlacement
    | ResourceUpdateParams.IamResourcePasswordPlacement
    | null;

  /**
   * Body param: ID of the credential provider to associate with the resource (set to
   * null to unset)
   */
  credential_provider_id?: string | null;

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
   * Body param: JWT header type for credentials minted by the zone issuer. Null uses
   * the default (at+jwt).
   */
  jwt_typ?: 'at+jwt' | 'JWT' | null;

  /**
   * Body param: Entity metadata (set to null or {} to remove metadata)
   */
  metadata?: ApplicationsAPI.MetadataUpdate | null;

  /**
   * Body param: Human-readable name. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  name?: string;

  /**
   * Body param: When true, the resource identifier is treated as a URI prefix,
   * protecting all URLs that share the identifier as a prefix.
   */
  prefix?: boolean;

  /**
   * Body param: Scopes supported by the resource (set to null to unset)
   */
  scopes?: Array<string> | null;
}

export namespace ResourceUpdateParams {
  /**
   * How a client presents an API key. Token exchange returns it as `method` with the
   * `Keycard-API-Key` token type, and leaves out `type`. A request with any other
   * member fails with a 400.
   */
  export interface IamResourceAPIKeyPlacement {
    /**
     * Where the client presents the key. `header`, `query` and `cookie` send it under
     * `name`. `scheme` sends `Authorization: <name> <key>`. `query` is a last resort,
     * because URLs end up in logs.
     */
    in: 'header' | 'query' | 'cookie' | 'scheme';

    /**
     * The name of the header, query parameter, cookie or authentication scheme, as an
     * RFC 9110 `token` (§5.6.2): letters, digits and the symbols ! # $ % & ' \* + - .
     * ^ \_ | ~ and the backtick. Header names (RFC 9110 §5.1), authentication schemes
     * (§11.1) and cookie names (RFC 6265 §4.1.1) are tokens by definition. A query
     * parameter name has no grammar of its own (RFC 3986 §3.4), so IAM holds it to the
     * same set. Clients percent-encode it like any query parameter name. With
     * `in: header`, it cannot be a header the client or a proxy sets itself: a
     * forbidden request header of the Fetch standard, such as `Host`,
     * `Content-Length`, `Cookie` or `Origin`, or a name starting `Proxy-` or `Sec-`,
     * nor `Forwarded` or a name starting `X-Forwarded-`. Names match in any case.
     */
    name: string;

    /**
     * Token exchange issues the key as `Keycard-API-Key`.
     */
    type: 'keycard-api-key';

    /**
     * Only with `in: scheme`: the parameter that holds the key, sent as
     * `Authorization: <name> <scheme_parameter>=<key>`. An authentication parameter
     * name, so an RFC 9110 `token` (§11.2).
     */
    scheme_parameter?: string;
  }

  /**
   * How a client presents each value of a username and password, such as a client ID
   * and secret. Token exchange returns it as `method` with the `Keycard-Password`
   * token type, and leaves out `type`. The two values must not share an `in` and a
   * `name`, ignoring case in `name`. A request with any other member fails with
   * a 400.
   */
  export interface IamResourcePasswordPlacement {
    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    password: IamResourcePasswordPlacement.Password;

    /**
     * Token exchange issues the username and password as `Keycard-Password`.
     */
    type: 'keycard-password';

    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    username: IamResourcePasswordPlacement.Username;
  }

  export namespace IamResourcePasswordPlacement {
    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    export interface Password {
      /**
       * Where the client presents the value.
       */
      in: 'header' | 'query';

      /**
       * The name of the header or query parameter, as an RFC 9110 `token` (§5.6.2).
       * Header names are tokens by definition (§5.1). A query parameter name has no
       * grammar of its own (RFC 3986 §3.4), so IAM holds it to the same set. Clients
       * percent-encode it like any query parameter name. With `in: header`, it cannot be
       * a header the client or a proxy sets itself: a forbidden request header of the
       * Fetch standard, such as `Host`, `Content-Length`, `Cookie` or `Origin`, or a
       * name starting `Proxy-` or `Sec-`, nor `Forwarded` or a name starting
       * `X-Forwarded-`. Names match in any case.
       */
      name: string;
    }

    /**
     * Where a client presents one value of a username and password. A request with any
     * other member fails with a 400.
     */
    export interface Username {
      /**
       * Where the client presents the value.
       */
      in: 'header' | 'query';

      /**
       * The name of the header or query parameter, as an RFC 9110 `token` (§5.6.2).
       * Header names are tokens by definition (§5.1). A query parameter name has no
       * grammar of its own (RFC 3986 §3.4), so IAM holds it to the same set. Clients
       * percent-encode it like any query parameter name. With `in: header`, it cannot be
       * a header the client or a proxy sets itself: a forbidden request header of the
       * Fetch standard, such as `Host`, `Content-Length`, `Cookie` or `Origin`, or a
       * name starting `Proxy-` or `Sec-`, nor `Forwarded` or a name starting
       * `X-Forwarded-`. Names match in any case.
       */
      name: string;
    }
  }
}

export interface ResourceListParams {
  /**
   * Cursor for forward pagination
   */
  after?: string;

  /**
   * Cursor for backward pagination
   */
  before?: string;

  /**
   * Filter resources by credential provider ID
   */
  credentialProviderId?: string;

  'expand[]'?: 'total_count' | 'credential_provider' | Array<'total_count' | 'credential_provider'>;

  /**
   * Resources that are not a dependency of this application. Repeatable (none of),
   * max 100.
   */
  'filter[dependency_of_application_id][ne]'?: string | Array<string>;

  /**
   * Restrict results to resources with this publicId. Repeatable, max 100. Mutually
   * exclusive with after/before.
   */
  'filter[id]'?: string | Array<string>;

  /**
   * Filter by exact resource identifier
   */
  'filter[identifier]'?: string | Array<string>;

  /**
   * Filter by owner type: `platform` (Keycard-managed) or `customer` (org-created).
   */
  'filter[owner_type]'?: 'platform' | 'customer';

  /**
   * Filter by exact resource slug
   */
  'filter[slug]'?: string | Array<string>;

  /**
   * Filter by trait. Repeated params are OR'd; each value is a single literal trait
   * (a comma is a literal character). Use `filter[traits][all]` for contains-all.
   */
  'filter[traits]'?: string | Array<string>;

  /**
   * Backward-compatible alias for `filter[identifier]`: exact match on a single
   * resource identifier.
   */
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
   * updated_at, name, identifier
   */
  sort?: string;
}

export interface ResourceDeleteParams {
  /**
   * Zone ID
   */
  zoneId: string;
}

export declare namespace Resources {
  export {
    type ResourceListResponse as ResourceListResponse,
    type ResourceCreateParams as ResourceCreateParams,
    type ResourceRetrieveParams as ResourceRetrieveParams,
    type ResourceUpdateParams as ResourceUpdateParams,
    type ResourceListParams as ResourceListParams,
    type ResourceDeleteParams as ResourceDeleteParams,
  };
}
