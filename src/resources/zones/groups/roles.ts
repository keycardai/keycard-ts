// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Roles extends APIResource {
  /**
   * Returns the roles assigned to the group. Members inherit these roles. Returns
   * the shared role-assignment shape with `principal_type` set to `group`. Use
   * cursor pagination via `after`/`before`; pass `expand[]=total_count` to include
   * the matching row count. Pass `filter[id]` (repeatable, max 100) to restrict
   * results to a known set of role assignments, mutually exclusive with
   * `after`/`before` (returns 400 if combined). When `filter[id]` is set, `limit` is
   * ignored and the response contains every requested assignment that exists on the
   * group, in a single page. IDs not on the group are silently omitted. Pass
   * `filter[scope_id]` (repeatable, max 100) to keep only the assignments scoped to
   * those targets, and `filter[scoped]=false` to keep only unscoped assignments (the
   * ones applying to the zone itself).
   */
  list(groupID: string, params: RoleListParams, options?: RequestOptions): APIPromise<RoleListResponse> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/groups/${groupID}/roles`, { query, ...options });
  }

  /**
   * Assigns a role to the group; members inherit it. Provide role_id, or
   * role_identifier with owner_type. Returns the shared role-assignment shape with
   * `principal_type` set to `group`.
   */
  add(groupID: string, params: RoleAddParams, options?: RequestOptions): APIPromise<RoleAddResponse> {
    const { zoneId, ...body } = params;
    return this._client.post(path`/zones/${zoneId}/groups/${groupID}/roles`, { body, ...options });
  }

  /**
   * Revokes a role from the group. Provide the same (scope_type, scope_id) pair the
   * grant was created with, or omit both to revoke the unscoped grant.
   */
  remove(roleID: string, params: RoleRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId, groupId, scope_id, scope_type } = params;
    return this._client.delete(path`/zones/${zoneId}/groups/${groupId}/roles/${roleID}`, {
      query: { scope_id, scope_type },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface RoleListResponse {
  items: Array<RoleListResponse.Item>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: RoleListResponse.Pagination;
}

export namespace RoleListResponse {
  /**
   * Represents a role assigned to a principal within a zone
   */
  export interface Item {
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

/**
 * Represents a role assigned to a principal within a zone
 */
export interface RoleAddResponse {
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

export interface RoleListParams {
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
  'expand[]'?: 'total_count' | Array<'total_count'>;

  /**
   * Query param: Restrict results to the role assignment with this ID. Repeatable,
   * max 100. Mutually exclusive with after/before.
   */
  'filter[id]'?: string | Array<string>;

  /**
   * Query param: Restrict results to assignments scoped to this target ID (e.g. a
   * zone ID). Repeatable, max 100; values are OR'd. Unscoped assignments never
   * match.
   */
  'filter[scope_id]'?: string | Array<string>;

  /**
   * Query param: `false` keeps only unscoped assignments (those applying to the zone
   * itself, e.g. an org role); `true` keeps only scoped ones. Omit to list both.
   */
  'filter[scoped]'?: boolean;

  /**
   * Query param: Maximum number of items to return
   */
  limit?: number;
}

export interface RoleAddParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Body param: Owner type of the role to assign. Required with role_identifier (an
   * identifier is unique only per owner type); must be omitted with role_id.
   */
  owner_type?: 'platform' | 'customer';

  /**
   * Body param: ID of the role to assign. Provide exactly one of role_id or
   * role_identifier; owner_type must be omitted when role_id is used.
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
   * Body param: The ID of the resource to scope the grant to. Provide together with
   * scope_type, or omit both for an unscoped assignment. When scope_type is `zone`,
   * this must reference a different zone in the same organization.
   */
  scope_id?: string;

  /**
   * Body param: The kind of resource to scope the grant to (e.g. `zone`). Provide
   * together with scope_id, or omit both for an unscoped assignment (applies to the
   * owning zone itself). Only platform roles on the org zone may carry a scope.
   */
  scope_type?: string;
}

export interface RoleRemoveParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Path param: Group ID
   */
  groupId: string;

  /**
   * Query param: Scope target of the grant to revoke. Provide together with
   * scope_type.
   */
  scope_id?: string;

  /**
   * Query param: Scope kind of the grant to revoke. Provide together with scope_id.
   */
  scope_type?: string;
}

export declare namespace Roles {
  export {
    type RoleListResponse as RoleListResponse,
    type RoleAddResponse as RoleAddResponse,
    type RoleListParams as RoleListParams,
    type RoleAddParams as RoleAddParams,
    type RoleRemoveParams as RoleRemoveParams,
  };
}
