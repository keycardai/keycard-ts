// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ProvidersAPI from '../providers';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Members extends APIResource {
  /**
   * Returns a paginated list of the group's members. Use cursor pagination via
   * `after`/`before`. Pass `expand[]=user` to embed each member's full user record
   * and `expand[]=total_count` to include the matching row count. Pass `query[]`
   * (repeatable, 1-255 chars) to search members by their user's email or `subject`
   * (substring match, OR'd across repeated values). Pass `filter[id]` (repeatable,
   * max 100) to restrict results to a known set of members by user ID — mutually
   * exclusive with `after`/`before` (returns 400 if combined). When `filter[id]` is
   * set, `limit` is ignored and the response contains every requested member that
   * exists in the group, in a single page. IDs not in the group are silently
   * omitted.
   */
  list(groupID: string, params: MemberListParams, options?: RequestOptions): APIPromise<MemberListResponse> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/groups/${groupID}/members`, { query, ...options });
  }

  /**
   * Adds a user to a group managed in Keycard. Membership of externally synced
   * groups is not managed manually.
   */
  add(groupID: string, params: MemberAddParams, options?: RequestOptions): APIPromise<GroupMember> {
    const { zoneId, ...body } = params;
    return this._client.post(path`/zones/${zoneId}/groups/${groupID}/members`, { body, ...options });
  }

  /**
   * Removes a user from a group managed in Keycard. Membership of externally synced
   * groups is not managed manually. A member is identified by its user's ID.
   */
  remove(userID: string, params: MemberRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId, groupId } = params;
    return this._client.delete(path`/zones/${zoneId}/groups/${groupId}/members/${userID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * A user's membership in a group
 */
export interface GroupMember {
  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * ID of the user
   */
  user_id: string;

  /**
   * An authenticated user entity
   */
  user?: GroupMember.User;
}

export namespace GroupMember {
  /**
   * An authenticated user entity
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

/**
 * Schema for adding a user to a group
 */
export interface GroupMemberCreate {
  /**
   * ID of the user to add to the group
   */
  user_id: string;
}

export interface MemberListResponse {
  items: Array<GroupMember>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: MemberListResponse.Pagination;
}

export namespace MemberListResponse {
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

export interface MemberListParams {
  /**
   * Path param: Zone ID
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
  'expand[]'?: 'total_count' | 'user' | Array<'total_count' | 'user'>;

  /**
   * Query param: Restrict results to the member with this user ID. Repeatable,
   * max 100. Mutually exclusive with after/before.
   */
  'filter[id]'?: string | Array<string>;

  /**
   * Query param: Maximum number of items to return
   */
  limit?: number;

  /**
   * Query param: Search members by their user's email or `subject` (substring match)
   */
  'query[]'?: string | Array<string>;
}

export interface MemberAddParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Body param: ID of the user to add to the group
   */
  user_id: string;
}

export interface MemberRemoveParams {
  /**
   * Zone ID
   */
  zoneId: string;

  /**
   * Group ID
   */
  groupId: string;
}

export declare namespace Members {
  export {
    type GroupMember as GroupMember,
    type GroupMemberCreate as GroupMemberCreate,
    type MemberListResponse as MemberListResponse,
    type MemberListParams as MemberListParams,
    type MemberAddParams as MemberAddParams,
    type MemberRemoveParams as MemberRemoveParams,
  };
}
