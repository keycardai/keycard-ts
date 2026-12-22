// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ProvidersAPI from './providers';
import * as UserAgentsAPI from './user-agents';
import * as ApplicationsAPI from './applications/applications';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Sessions extends APIResource {
  /**
   * Returns details of a specific session by session ID
   */
  retrieve(id: string, params: SessionRetrieveParams, options?: RequestOptions): APIPromise<Session> {
    const { zoneId } = params;
    return this._client.get(path`/zones/${zoneId}/sessions/${id}`, options);
  }

  /**
   * Revokes the target and its federated descendants if their stored status is
   * active, even after effective expiry. Other stored-active descendants are revoked
   * if live or marked expired if not.
   */
  update(id: string, params: SessionUpdateParams, options?: RequestOptions): APIPromise<Session> {
    const { zoneId, ...body } = params;
    return this._client.patch(path`/zones/${zoneId}/sessions/${id}`, { body, ...options });
  }

  /**
   * Returns sessions in the specified zone. By default, returns entry sessions (app
   * user sessions with an initiator that are roots or direct children of a root user
   * session). Use include_nested=true to include nested sessions. Can be filtered by
   * session type, status, user, and background access.
   */
  list(
    zoneID: string,
    query: SessionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionListResponse> {
    return this._client.get(path`/zones/${zoneID}/sessions`, { query, ...options });
  }

  /**
   * Revokes the target and its federated descendants if their stored status is
   * active, even after effective expiry. Other stored-active descendants are revoked
   * if live or marked expired if not. Returns 204 even if the target was already
   * revoked or marked expired.
   */
  delete(id: string, params: SessionDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId } = params;
    return this._client.delete(path`/zones/${zoneId}/sessions/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * An authenticated identity session. Sessions can be user sessions (representing
 * end-user authentication) or application sessions (representing
 * service-to-service authentication). User sessions support hierarchical
 * relationships via parent_id, while application sessions are always standalone.
 */
export type Session = Session.IamUserSessionType | Session.IamApplicationSessionType;

export namespace Session {
  /**
   * User session type-specific fields
   */
  export interface IamUserSessionType {
    session_type: 'user';

    /**
     * User ID
     */
    user_id: string;

    /**
     * Session ID
     */
    id?: string;

    /**
     * @deprecated Whether the session is currently active (deprecated - use status
     * instead)
     */
    active?: boolean;

    /**
     * @deprecated An Application is a software system with an associated identity that
     * can access Resources. It may act on its own behalf (machine-to-machine) or on
     * behalf of a user (delegated access).
     */
    application?: ApplicationsAPI.Application;

    /**
     * Application ID that initiated this session
     */
    application_id?: string;

    /**
     * Date when the session was authenticated
     */
    authenticated_at?: string;

    /**
     * Whether the session has background access
     */
    background?: boolean;

    /**
     * Entity creation timestamp
     */
    created_at?: string;

    /**
     * Date when session expires
     */
    expires_at?: string;

    /**
     * Issuer URL from IdP
     */
    issuer?: string;

    /**
     * Session metadata
     */
    metadata?: IamUserSessionType.Metadata;

    /**
     * Organization that owns this session
     */
    organization_id?: string;

    /**
     * Parent session ID for hierarchical sessions (user sessions only). When null,
     * this is a web session - a top-level session initiated directly by a user. When
     * set, this is a child session derived from the parent, used for token refresh or
     * delegation. Application sessions cannot have parents.
     */
    parent_id?: string;

    /**
     * Provider ID
     */
    provider_id?: string;

    /**
     * Session claims data (ID token claims for users, application claims for
     * applications)
     */
    session_data?: { [key: string]: unknown };

    status?: 'active' | 'expired' | 'revoked';

    /**
     * Subject claim from IdP
     */
    subject?: string;

    /**
     * Entity update timestamp
     */
    updated_at?: string;

    /**
     * @deprecated An authenticated user entity
     */
    user?: IamUserSessionType.User;

    /**
     * @deprecated A User Agent represents a user agent (browser, desktop app, CLI
     * tool) that can initiate user sessions via OAuth 2.0 Dynamic Client Registration.
     */
    user_agent?: UserAgentsAPI.UserAgent;

    /**
     * User agent ID (browser/client) that initiated this session
     */
    user_agent_id?: string;

    /**
     * Zone this session belongs to
     */
    zone_id?: string;
  }

  export namespace IamUserSessionType {
    /**
     * Session metadata
     */
    export interface Metadata {
      /**
       * Name of the initiating application or user agent
       */
      name: string;
    }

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

  /**
   * Application session type-specific fields
   */
  export interface IamApplicationSessionType {
    /**
     * Application ID that initiated this session
     */
    application_id: string;

    /**
     * Issuer URL from IdP
     */
    issuer: string;

    /**
     * Provider ID
     */
    provider_id: string;

    session_type: 'application';

    /**
     * Subject claim from IdP
     */
    subject: string;

    /**
     * Session ID
     */
    id?: string;

    /**
     * @deprecated Whether the session is currently active (deprecated - use status
     * instead)
     */
    active?: boolean;

    /**
     * @deprecated An Application is a software system with an associated identity that
     * can access Resources. It may act on its own behalf (machine-to-machine) or on
     * behalf of a user (delegated access).
     */
    application?: ApplicationsAPI.Application;

    /**
     * Date when the session was authenticated
     */
    authenticated_at?: string;

    /**
     * Whether the session has background access
     */
    background?: boolean;

    /**
     * Entity creation timestamp
     */
    created_at?: string;

    /**
     * Date when session expires
     */
    expires_at?: string;

    /**
     * Session metadata
     */
    metadata?: IamApplicationSessionType.Metadata;

    /**
     * Organization that owns this session
     */
    organization_id?: string;

    /**
     * Session claims data (ID token claims for users, application claims for
     * applications)
     */
    session_data?: { [key: string]: unknown };

    status?: 'active' | 'expired' | 'revoked';

    /**
     * Entity update timestamp
     */
    updated_at?: string;

    /**
     * Zone this session belongs to
     */
    zone_id?: string;
  }

  export namespace IamApplicationSessionType {
    /**
     * Session metadata
     */
    export interface Metadata {
      /**
       * Name of the initiating application or user agent
       */
      name: string;
    }
  }
}

export interface SessionListResponse {
  items: Array<Session>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: SessionListResponse.Pagination;
}

export namespace SessionListResponse {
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

export interface SessionRetrieveParams {
  /**
   * Zone ID
   */
  zoneId: string;
}

export interface SessionUpdateParams {
  /**
   * Path param: Zone ID
   */
  zoneId: string;

  /**
   * Body param
   */
  status: 'revoked';
}

export interface SessionListParams {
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
   * Filter by background access. Omit to list both.
   */
  'filter[background]'?: boolean;

  /**
   * Include nested sessions. When false (default), only returns entry sessions
   * (direct children of root user sessions). When true, returns all sessions with an
   * initiator, including nested sessions.
   */
  include_nested?: 'true';

  /**
   * Maximum number of items to return
   */
  limit?: number;

  session_type?: 'user' | 'application';

  status?: 'active' | 'expired' | 'revoked';

  /**
   * Filter by user ID
   */
  user_id?: string;
}

export interface SessionDeleteParams {
  /**
   * Zone ID
   */
  zoneId: string;
}

export declare namespace Sessions {
  export {
    type Session as Session,
    type SessionListResponse as SessionListResponse,
    type SessionRetrieveParams as SessionRetrieveParams,
    type SessionUpdateParams as SessionUpdateParams,
    type SessionListParams as SessionListParams,
    type SessionDeleteParams as SessionDeleteParams,
  };
}
