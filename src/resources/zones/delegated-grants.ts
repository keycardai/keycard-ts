// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ProvidersAPI from './providers';
import * as DependenciesAPI from './applications/dependencies';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class DelegatedGrants extends APIResource {
  /**
   * Returns details of a specific delegated grant by grant ID
   */
  retrieve(id: string, params: DelegatedGrantRetrieveParams, options?: RequestOptions): APIPromise<Grant> {
    const { zoneId } = params;
    return this._client.get(path`/zones/${zoneId}/delegated-grants/${id}`, options);
  }

  /**
   * Revokes an active delegated grant
   */
  update(id: string, params: DelegatedGrantUpdateParams, options?: RequestOptions): APIPromise<Grant> {
    const { zoneId, ...body } = params;
    return this._client.patch(path`/zones/${zoneId}/delegated-grants/${id}`, { body, ...options });
  }

  /**
   * Returns a paginated list of delegated grants in the specified zone. Can be
   * filtered by user, resource, or status. Use cursor pagination via
   * `after`/`before`. Sort: comma-separated field list; prefix with `-` for
   * descending. Use `expand[]=total_count` to include the matching row count.
   */
  list(
    zoneID: string,
    query: DelegatedGrantListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DelegatedGrantListResponse> {
    return this._client.get(path`/zones/${zoneID}/delegated-grants`, { query, ...options });
  }

  /**
   * Permanently revokes a delegated grant, removing the user's access to the
   * protected resource
   */
  delete(id: string, params: DelegatedGrantDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId } = params;
    return this._client.delete(path`/zones/${zoneId}/delegated-grants/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * User authorization for a resource to be accessed on their behalf. The grant
 * links the user, resource, and the provider that issued the grant.
 */
export interface Grant {
  /**
   * Unique identifier of the delegated grant
   */
  id: string;

  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * Date when grant expires
   */
  expires_at: string;

  /**
   * Organization that owns this grant
   */
  organization_id: string;

  /**
   * ID of the provider that issued this grant
   */
  provider_id: string;

  /**
   * Indicates whether a refresh token is stored for this grant. Grants with refresh
   * tokens can be refreshed even after access token expiration.
   */
  refresh_token_set: boolean;

  /**
   * ID of resource receiving grant
   */
  resource_id: string;

  /**
   * Granted OAuth scopes
   */
  scopes: Array<string>;

  status: 'active' | 'expired' | 'revoked';

  /**
   * Entity update timestamp
   */
  updated_at: string;

  /**
   * Reference to the user granting permission
   */
  user_id: string;

  /**
   * Zone this grant belongs to
   */
  zone_id: string;

  /**
   * @deprecated Whether the grant is currently active (deprecated - use status
   * instead)
   */
  active?: boolean;

  /**
   * @deprecated A Provider is a system that supplies access to Resources and allows
   * actors (Users or Applications) to authenticate.
   */
  provider?: ProvidersAPI.Provider;

  /**
   * Timestamp when this grant's tokens were last refreshed. Omitted if grant was
   * never refreshed.
   */
  refreshed_at?: string;

  /**
   * @deprecated A Resource is a system that exposes protected information or
   * functionality. It requires authentication of the requesting actor, which may be
   * a user or application, before allowing access.
   */
  resource?: DependenciesAPI.Resource;

  /**
   * @deprecated An authenticated user entity
   */
  user?: Grant.User;
}

export namespace Grant {
  /**
   * @deprecated An authenticated user entity
   */
  export interface User {
    /**
     * Unique identifier of the user
     */
    id: string;

    /**
     * Entity creation timestamp
     */
    created_at: string;

    /**
     * Email address of the user
     */
    email: string;

    /**
     * Whether the email address has been verified
     */
    email_verified: boolean;

    /**
     * Whether the user is synced from an external directory over SCIM. When true the
     * user is directory-owned: `status` cannot be changed and the user cannot be
     * deleted through this API while the zone has `external_sync_enabled` set.
     */
    external: boolean;

    /**
     * Zone-scoped user identifier. Defaults to the user's Keycard ID. When the
     * provider has user_identifier_claim configured, the value is set from that claim
     * at user creation time.
     */
    identifier: string;

    /**
     * Organization that owns this user
     */
    organization_id: string;

    /**
     * Status of the user. Disabled users cannot authenticate.
     */
    status: 'active' | 'disabled';

    /**
     * Entity update timestamp
     */
    updated_at: string;

    /**
     * Zone this user belongs to
     */
    zone_id: string;

    /**
     * Date when the user was last authenticated
     */
    authenticated_at?: string;

    /**
     * @deprecated Deprecated: read a user's credentials from
     * `GET /zones/{zoneId}/users/{id}/credentials` instead. Authentication credentials
     * for this user. Returned by the list and single-user GET endpoints when
     * `expand[]=credentials` or `expand[]=credentials.provider` is set. The latter
     * also inlines the identity provider on federation credentials when available.
     */
    credentials?: Array<User.IamUserCredentialFederation | User.IamUserCredentialPassword>;

    /**
     * Delegated-grant count for this user. Populated only when `expand[]=grant_count`
     * is set on the listing endpoint.
     */
    grant_count?: number;

    /**
     * Groups this user belongs to within the zone. Populated only when
     * `expand[]=groups` is set on the listing endpoint.
     */
    groups?: Array<User.Group>;

    /**
     * Issuer identifier of the identity provider
     */
    issuer?: string;

    /**
     * Reference to the identity provider. This field is undefined when the source
     * identity provider is deleted but the user is not deleted.
     */
    provider_id?: string;

    /**
     * Role grants for this user within the zone. Populated only when
     * `expand[]=role-assignments` is set on the listing endpoint.
     */
    role_assignments?: Array<User.RoleAssignment>;

    /**
     * Session count for this user. Populated only when `expand[]=session_count` is set
     * on the listing endpoint.
     */
    session_count?: number;

    /**
     * Subject identifier from the identity provider
     */
    subject?: string;
  }

  export namespace User {
    /**
     * Federation credential: the user authenticates through an identity provider.
     */
    export interface IamUserCredentialFederation {
      /**
       * Entity creation timestamp
       */
      created_at: string;

      /**
       * ID of the identity provider backing this credential. `null` when the source
       * provider has been deleted.
       */
      provider_id: string | null;

      type: 'federation';

      /**
       * Entity update timestamp
       */
      updated_at: string;

      /**
       * Issuer identifier of the identity provider.
       */
      issuer?: string;

      /**
       * A Provider is a system that supplies access to Resources and allows actors
       * (Users or Applications) to authenticate.
       */
      provider?: ProvidersAPI.Provider;

      /**
       * Subject identifier from the identity provider.
       */
      subject?: string;
    }

    /**
     * Password credential: the user authenticates with email and password. The email
     * lives on the user.
     */
    export interface IamUserCredentialPassword {
      /**
       * Entity creation timestamp
       */
      created_at: string;

      type: 'password';

      /**
       * Entity update timestamp
       */
      updated_at: string;
    }

    /**
     * A group a user belongs to within a zone.
     */
    export interface Group {
      /**
       * Unique identifier of the group
       */
      id: string;

      /**
       * Whether the group is synced from an external directory. When true the group is
       * directory-owned and its membership is read-only; when false it is managed in
       * Keycard.
       */
      external: boolean;

      /**
       * Issuer of the external directory the group was synced from. `null` for groups
       * managed in Keycard. Read-only: set by external sync, never by the caller.
       */
      external_issuer: string | null;

      /**
       * Zone-unique slug that policy rules match on.
       */
      identifier: string;

      /**
       * Human-readable group name
       */
      name: string;
    }

    /**
     * A role granted to a user within a zone.
     */
    export interface RoleAssignment {
      /**
       * ID of the assigned role
       */
      role_id: string;

      /**
       * Role identifier: a lowercase slug (letters and digits separated by single
       * hyphens or underscores), unique per owner type within a zone. Role identifiers
       * surface in policy evaluation, so the slug restriction keeps them unambiguous in
       * policy text.
       */
      role_identifier: string;

      /**
       * Owner type of the granted role. Disambiguates roles that share an identifier
       * across owner types.
       */
      role_owner_type: 'platform' | 'customer';

      /**
       * The resource this grant is scoped to, or null when the grant is unscoped
       * (applies to the owning zone itself).
       */
      scope: RoleAssignment.Scope | null;

      /**
       * The principal that holds this grant: `user` when assigned directly to the user,
       * or `group` when inherited through group membership.
       */
      source: 'user' | 'group';

      /**
       * ID of the group this grant is inherited from. Present only when `source` is
       * `group`.
       */
      group_id?: string;
    }

    export namespace RoleAssignment {
      /**
       * The resource this grant is scoped to, or null when the grant is unscoped
       * (applies to the owning zone itself).
       */
      export interface Scope {
        /**
         * The ID of the scoped resource.
         */
        id: string;

        /**
         * The kind of resource this grant is scoped to (e.g. `zone`).
         */
        type: string;
      }
    }
  }
}

export interface DelegatedGrantListResponse {
  items: Array<Grant>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: DelegatedGrantListResponse.Pagination;
}

export namespace DelegatedGrantListResponse {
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

export interface DelegatedGrantRetrieveParams {
  /**
   * Zone ID
   */
  zoneId: string;
}

export interface DelegatedGrantUpdateParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Body param
   */
  status: 'revoked';
}

export interface DelegatedGrantListParams {
  active?: 'true';

  /**
   * Cursor for forward pagination
   */
  after?: string;

  /**
   * Cursor for backward pagination
   */
  before?: string;

  'expand[]'?: 'total_count' | Array<'total_count'>;

  /**
   * Maximum number of items to return
   */
  limit?: number;

  /**
   * Filter by resource ID
   */
  resource_id?: string;

  /**
   * Comma-separated sort fields. Prefix with - for descending. Allowed: created_at,
   * status. Defaults to -created_at. status sorts active, expired, then revoked
   * (-status reverses this order). Use status,-created_at to group active grants
   * first with newest first within each status.
   */
  sort?: string;

  status?: 'active' | 'expired' | 'revoked';

  /**
   * Filter by user ID
   */
  user_id?: string;
}

export interface DelegatedGrantDeleteParams {
  /**
   * Zone ID
   */
  zoneId: string;
}

export declare namespace DelegatedGrants {
  export {
    type Grant as Grant,
    type DelegatedGrantListResponse as DelegatedGrantListResponse,
    type DelegatedGrantRetrieveParams as DelegatedGrantRetrieveParams,
    type DelegatedGrantUpdateParams as DelegatedGrantUpdateParams,
    type DelegatedGrantListParams as DelegatedGrantListParams,
    type DelegatedGrantDeleteParams as DelegatedGrantDeleteParams,
  };
}
