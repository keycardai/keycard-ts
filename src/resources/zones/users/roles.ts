// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Manage role assignments for users in a zone.
 */
export class Roles extends APIResource {
  /**
   * Returns the roles assigned to the specified user within the zone. Use cursor
   * pagination via `after`/`before`; pass `expand[]=total_count` to include the
   * matching row count. Pass `filter[scope_id]` (repeatable, max 100) to keep only
   * the assignments scoped to those targets, and `filter[scoped]=false` to keep only
   * unscoped assignments (the ones applying to the zone itself), so a known set of
   * targets resolves in a fixed number of requests.
   */
  list(userID: string, params: RoleListParams, options?: RequestOptions): APIPromise<RoleListResponse> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/users/${userID}/roles`, { query, ...options });
  }

  /**
   * Assigns a role to the user. Provide exactly one of role_id or role_identifier;
   * when role_identifier is used, owner_type is required to disambiguate roles that
   * share an identifier across owner types (and must be omitted with role_id). An
   * optional (scope_type, scope_id) pair scopes the grant; only platform roles on
   * the org zone may carry a scope, and a `zone` scope must reference a different
   * zone in the same organization.
   */
  assign(userID: string, params: RoleAssignParams, options?: RequestOptions): APIPromise<RoleAssignResponse> {
    const { zoneId, ...body } = params;
    return this._client.post(path`/zones/${zoneId}/users/${userID}/roles`, { body, ...options });
  }

  /**
   * Revokes a role from the user. Provide the same (scope_type, scope_id) pair the
   * grant was created with, or omit both to revoke the unscoped grant.
   */
  revoke(roleID: string, params: RoleRevokeParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId, userId, scope_id, scope_type } = params;
    return this._client.delete(path`/zones/${zoneId}/users/${userId}/roles/${roleID}`, {
      query: { scope_id, scope_type },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * Represents a role assigned to a principal within a zone
 */
export interface RoleAssignment {
  /**
   * Unique identifier of the role assignment
   */
  id: string;

  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * ID of the principal the role is assigned to (a user, application, or group ID).
   */
  principal_id: string;

  /**
   * The kind of principal the role is assigned to: `user`, `application`, or
   * `group`. A role assigned to a `group` is inherited by that group's members.
   */
  principal_type: string;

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
   * Owner type of the assigned role. Disambiguates roles that share an identifier
   * across owner types.
   */
  role_owner_type: 'platform' | 'customer';

  /**
   * Entity update timestamp
   */
  updated_at: string;

  /**
   * Zone this assignment belongs to
   */
  zone_id: string;

  /**
   * The ID of the scoped resource. Null when the assignment is unscoped.
   */
  scope_id?: string | null;

  /**
   * The kind of resource this grant is scoped to (e.g. `zone`). Null when the
   * assignment is unscoped (applies to the owning zone itself).
   */
  scope_type?: string | null;
}

/**
 * Schema for assigning a role to a principal. Provide exactly one of role_id or
 * role_identifier. When role_identifier is used, owner_type is required to
 * disambiguate roles that share an identifier across owner types; owner_type must
 * be omitted when role_id is used.
 */
export interface RoleAssignmentCreate {
  /**
   * Owner type of the role to assign. Required with role_identifier (an identifier
   * is unique only per owner type); must be omitted with role_id.
   */
  owner_type?: 'platform' | 'customer';

  /**
   * ID of the role to assign. Provide exactly one of role_id or role_identifier;
   * owner_type must be omitted when role_id is used.
   */
  role_id?: string;

  /**
   * Role identifier: a lowercase slug (letters and digits separated by single
   * hyphens or underscores), unique per owner type within a zone. Role identifiers
   * surface in policy evaluation, so the slug restriction keeps them unambiguous in
   * policy text.
   */
  role_identifier?: string;

  /**
   * The ID of the resource to scope the grant to. Provide together with scope_type,
   * or omit both for an unscoped assignment. When scope_type is `zone`, this must
   * reference a different zone in the same organization.
   */
  scope_id?: string;

  /**
   * The kind of resource to scope the grant to (e.g. `zone`). Provide together with
   * scope_id, or omit both for an unscoped assignment (applies to the owning zone
   * itself). Only platform roles on the org zone may carry a scope.
   */
  scope_type?: string;
}

export interface RoleListResponse {
  items: Array<RoleListResponse.Item>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: RoleListResponse.Pagination;
}

export namespace RoleListResponse {
  export interface Item {
    id: string;

    created_at: string;

    principal_id: string;

    principal_type: string;

    role_id: string;

    /**
     * Role identifier: a lowercase slug (letters and digits separated by single
     * hyphens or underscores), unique per owner type within a zone. Role identifiers
     * surface in policy evaluation, so the slug restriction keeps them unambiguous in
     * policy text.
     */
    role_identifier: string;

    role_owner_type: 'platform' | 'customer';

    updated_at: string;

    zone_id: string;

    scope_id?: string | null;

    scope_type?: string | null;
  }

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

export interface RoleAssignResponse {
  id: string;

  created_at: string;

  principal_id: string;

  principal_type: string;

  role_id: string;

  /**
   * Role identifier: a lowercase slug (letters and digits separated by single
   * hyphens or underscores), unique per owner type within a zone. Role identifiers
   * surface in policy evaluation, so the slug restriction keeps them unambiguous in
   * policy text.
   */
  role_identifier: string;

  role_owner_type: 'platform' | 'customer';

  updated_at: string;

  zone_id: string;

  scope_id?: string | null;

  scope_type?: string | null;
}

export interface RoleListParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Query param
   */
  after?: string;

  /**
   * Query param
   */
  before?: string;

  /**
   * Query param
   */
  expand?: Array<'total_count'>;

  /**
   * Query param
   */
  'filter[scope_id]'?: Array<string>;

  /**
   * Query param
   */
  'filter[scoped]'?: boolean;

  /**
   * Query param
   */
  limit?: number;
}

export interface RoleAssignParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Body param
   */
  owner_type?: 'platform' | 'customer';

  /**
   * Body param
   */
  role_id?: string;

  /**
   * Body param: Role identifier: a lowercase slug (letters and digits separated by
   * single hyphens or underscores), unique per owner type within a zone. Role
   * identifiers surface in policy evaluation, so the slug restriction keeps them
   * unambiguous in policy text.
   */
  role_identifier?: string;

  /**
   * Body param
   */
  scope_id?: string;

  /**
   * Body param
   */
  scope_type?: string;
}

export interface RoleRevokeParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Path param
   */
  userId: string;

  /**
   * Query param
   */
  scope_id?: string;

  /**
   * Query param
   */
  scope_type?: string;
}

export declare namespace Roles {
  export {
    type RoleAssignment as RoleAssignment,
    type RoleAssignmentCreate as RoleAssignmentCreate,
    type RoleListResponse as RoleListResponse,
    type RoleAssignResponse as RoleAssignResponse,
    type RoleListParams as RoleListParams,
    type RoleAssignParams as RoleAssignParams,
    type RoleRevokeParams as RoleRevokeParams,
  };
}
