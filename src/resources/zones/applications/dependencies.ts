// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ProvidersAPI from '../providers';
import * as ApplicationsAPI from './applications';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Dependencies extends APIResource {
  /**
   * Retrieves a specific resource dependency of an application
   */
  retrieve(
    dependencyID: string,
    params: DependencyRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<Resource> {
    const { zoneId, id } = params;
    return this._client.get(path`/zones/${zoneId}/applications/${id}/dependencies/${dependencyID}`, options);
  }

  /**
   * Returns resource dependencies for an application
   */
  list(
    id: string,
    params: DependencyListParams,
    options?: RequestOptions,
  ): APIPromise<DependencyListResponse> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/applications/${id}/dependencies`, { query, ...options });
  }

  /**
   * Adds a resource dependency to an application
   */
  add(dependencyID: string, params: DependencyAddParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId, id, when_accessing } = params;
    return this._client.put(path`/zones/${zoneId}/applications/${id}/dependencies/${dependencyID}`, {
      query: { when_accessing },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Removes a resource dependency from an application
   */
  remove(dependencyID: string, params: DependencyRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId, id } = params;
    return this._client.delete(path`/zones/${zoneId}/applications/${id}/dependencies/${dependencyID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * A Resource is a system that exposes protected information or functionality. It
 * requires authentication of the requesting actor, which may be a user or
 * application, before allowing access.
 */
export interface Resource {
  /**
   * Unique identifier of the resource
   */
  id: string;

  /**
   * The expected type of client for this credential. Native clients must use
   * localhost URLs for redirect_uris or URIs with custom schemes. Web clients must
   * use https URLs and must not use localhost as the hostname.
   */
  application_type: 'native' | 'web';

  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * How the resource's API takes a vault credential that cannot go out as `Bearer`
   * or `Basic`. `type` is `keycard-api-key` for an API key or `keycard-password` for
   * a username and password. Token exchange reads it only when the resource's
   * credential provider has type `keycard-vault`. Without it, the credential
   * provider or the vault secret's type decides the token type.
   */
  credential_placement: Resource.IamResourceAPIKeyPlacement | Resource.IamResourcePasswordPlacement | null;

  /**
   * User specified identifier, unique within the zone
   */
  identifier: string;

  /**
   * JWT header type for credentials minted by the zone issuer. Null uses the default
   * (at+jwt).
   */
  jwt_typ: 'at+jwt' | 'JWT' | null;

  /**
   * Human-readable name
   */
  name: string;

  /**
   * Organization that owns this resource
   */
  organization_id: string;

  /**
   * Who owns this resource. Platform-owned resources cannot be modified via API.
   */
  owner_type: 'platform' | 'customer';

  /**
   * When true, the resource identifier is treated as a URI prefix, protecting all
   * URLs that share the identifier as a prefix at path/query/fragment boundaries.
   * Protocol and hostname must match exactly. When multiple prefix resources satisfy
   * an identifier query, the resource with the longest prefix is matched.
   */
  prefix: boolean;

  /**
   * URL-safe identifier, unique within the zone
   */
  slug: string;

  /**
   * Entity update timestamp
   */
  updated_at: string;

  /**
   * Zone this resource belongs to
   */
  zone_id: string;

  /**
   * @deprecated An Application is a software system with an associated identity that
   * can access Resources. It may act on its own behalf (machine-to-machine) or on
   * behalf of a user (delegated access).
   */
  application?: ApplicationsAPI.Application;

  /**
   * ID of the application that provides this resource
   */
  application_id?: string;

  /**
   * Credential lifetime override in seconds. When set, overrides the default
   * credential lifetime for this resource. When absent, the default from the
   * provider or zone is used.
   */
  credential_lifetime_seconds?: number | null;

  /**
   * A Provider is a system that supplies access to Resources and allows actors
   * (Users or Applications) to authenticate.
   */
  credential_provider?: ProvidersAPI.Provider;

  /**
   * ID of the credential provider for this resource
   */
  credential_provider_id?: string;

  /**
   * Human-readable description
   */
  description?: string | null;

  /**
   * Entity metadata
   */
  metadata?: ApplicationsAPI.Metadata;

  /**
   * Scopes supported by the resource
   */
  scopes?: Array<string> | null;

  /**
   * List of resource IDs that, when accessed, make this dependency available. Only
   * present when this resource is returned as a dependency.
   */
  when_accessing?: Array<string>;
}

export namespace Resource {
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

export interface DependencyListResponse {
  items: Array<Resource>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: DependencyListResponse.Pagination;
}

export namespace DependencyListResponse {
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

export interface DependencyRetrieveParams {
  zoneId: string;

  id: string;
}

export interface DependencyListParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Query param: Cursor for forward pagination
   */
  after?: string;

  /**
   * Query param: Cursor for backward pagination
   */
  before?: string;

  /**
   * Query param
   */
  cursor?: string;

  /**
   * Query param
   */
  'expand[]'?: 'total_count' | 'credential_provider' | Array<'total_count' | 'credential_provider'>;

  /**
   * Query param: Maximum number of items to return
   */
  limit?: number;

  /**
   * Query param
   */
  when_accessing?: string;
}

export interface DependencyAddParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Path param
   */
  id: string;

  /**
   * Query param
   */
  when_accessing?: Array<string>;
}

export interface DependencyRemoveParams {
  zoneId: string;

  id: string;
}

export declare namespace Dependencies {
  export {
    type Resource as Resource,
    type DependencyListResponse as DependencyListResponse,
    type DependencyRetrieveParams as DependencyRetrieveParams,
    type DependencyListParams as DependencyListParams,
    type DependencyAddParams as DependencyAddParams,
    type DependencyRemoveParams as DependencyRemoveParams,
  };
}
