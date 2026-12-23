// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ProvidersAPI from '../providers';
import * as RolesAPI from './roles';
import {
  RoleAssignParams,
  RoleAssignResponse,
  RoleAssignment as RolesAPIRoleAssignment,
  RoleAssignmentCreate,
  RoleListParams,
  RoleListResponse,
  RoleRevokeParams,
  Roles,
} from './roles';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Users extends APIResource {
  roles: RolesAPI.Roles = new RolesAPI.Roles(this._client);

  /**
   * Returns details of a specific user by user ID. Use `expand[]=role-assignments`
   * for the user's structured role grants and `expand[]=groups` for the user's group
   * memberships. Role grants are direct only by default, each tagged with `source`;
   * use `role_source=all` to also include group-inherited. Use
   * `expand[]=credentials` to include the user's authentication credentials without
   * inlining providers, or `expand[]=credentials.provider` to also inline the full
   * identity provider on each federation credential. Both credential expansions are
   * deprecated: use `GET /zones/{zoneId}/users/{id}/credentials` instead.
   */
  retrieve(
    id: string,
    params: UserRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<UserRetrieveResponse> {
    const { zoneId, ...query } = params;
    return this._client.get(path`/zones/${zoneId}/users/${id}`, { query, ...options });
  }

  /**
   * Update a user
   */
  update(id: string, params: UserUpdateParams, options?: RequestOptions): APIPromise<UserUpdateResponse> {
    const { zoneId, ...body } = params;
    return this._client.patch(path`/zones/${zoneId}/users/${id}`, { body, ...options });
  }

  /**
   * Returns a paginated list of users in the specified zone.
   *
   * Use cursor pagination via `after`/`before`. Sort: comma-separated field list;
   * prefix with `-` for descending. Use `expand[]=total_count` to include the
   * matching row count, `expand[]=session_count` to include per-user session counts,
   * `expand[]=grant_count` to include per-user delegated-grant counts,
   * `expand[]=role-assignments` to include each user's structured role grants
   * (direct grants only by default, each tagged with `source`; use `role_source=all`
   * to also include group-inherited), `expand[]=groups` to include each user's group
   * memberships, `expand[]=credentials` to include each user's authentication
   * credentials (each with its `provider_id`), and `expand[]=credentials.provider`
   * to additionally inline the full identity provider on each federation credential.
   * The `credentials` and `credentials.provider` expansions are deprecated: read a
   * user's credentials from `GET /zones/{zoneId}/users/{id}/credentials`. Filter by
   * exact email via `filter[email]` and by exact identifier via
   * `filter[identifier]`; restrict to members of a group via `filter[groups]`
   * (repeatable, OR'd across values); restrict to users granted a role via
   * `filter[role]` (role identifier, repeatable up to 100, OR'd across values;
   * matches direct grants by default — pass `role_source=group` or `role_source=all`
   * for group-inherited grants, and `filter[role_scope]=unscoped|scoped` to restrict
   * by grant scope); pass `filter[external]=false` for only users managed in Keycard
   * or `filter[external]=true` for only users provisioned by an external directory
   * (omit to list both); match exactly on the user's `subject` and `issuer` via
   * `filter[subject]` and `filter[issuer]` (each repeatable and OR'd across values;
   * AND'd with each other); search via `query[email]` / `query[subject]` / `query[]`
   * (substring match, OR'd across repeated values). `query[]` matches against email
   * and the user's `subject`. Pass `filter[id]` (repeatable, max 100) to restrict
   * results to a known set of users — mutually exclusive with `after`/`before`
   * (returns 400 if combined). When `filter[id]` is set, `limit` is ignored and the
   * response contains every requested user that exists in the zone, in a single
   * page. IDs not in the zone are silently omitted.
   */
  list(
    zoneID: string,
    query: UserListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UserListResponse> {
    return this._client.get(path`/zones/${zoneID}/users`, { query, ...options });
  }

  /**
   * Delete a user
   */
  delete(id: string, params: UserDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { zoneId } = params;
    return this._client.delete(path`/zones/${zoneId}/users/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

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

/**
 * An authenticated user entity
 */
export interface UserRetrieveResponse {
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
  credentials?: Array<
    UserRetrieveResponse.IamGoUserCredentialFederation | UserRetrieveResponse.IamGoUserCredentialPassword
  >;

  /**
   * Delegated-grant count for this user. Populated only when `expand[]=grant_count`
   * is set on the listing endpoint.
   */
  grant_count?: number;

  /**
   * Groups this user belongs to within the zone. Populated only when
   * `expand[]=groups` is set on the listing endpoint.
   */
  groups?: Array<UserRetrieveResponse.Group>;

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
  role_assignments?: Array<UserRetrieveResponse.RoleAssignment>;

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

export namespace UserRetrieveResponse {
  /**
   * Federation credential: the user authenticates through an identity provider.
   */
  export interface IamGoUserCredentialFederation {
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
     * The identity provider backing this credential. Populated only when the provider
     * expansion is requested (`expand[]=provider` on the user credentials list, or the
     * deprecated `expand[]=credentials.provider` on users) and the credential
     * references an existing provider.
     */
    provider?: IamGoUserCredentialFederation.Provider;

    /**
     * Subject identifier from the identity provider.
     */
    subject?: string;
  }

  export namespace IamGoUserCredentialFederation {
    /**
     * The identity provider backing this credential. Populated only when the provider
     * expansion is requested (`expand[]=provider` on the user credentials list, or the
     * deprecated `expand[]=credentials.provider` on users) and the credential
     * references an existing provider.
     */
    export interface Provider {
      id: string;

      created_at: string;

      identifier: string;

      name: string;

      organization_id: string;

      owner_type: 'platform' | 'customer';

      slug: string;

      updated_at: string;

      zone_id: string;

      client_id?: string | null;

      client_secret_set?: boolean;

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
  }

  /**
   * Password credential: the user authenticates with email and password. The email
   * lives on the user.
   */
  export interface IamGoUserCredentialPassword {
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

/**
 * An authenticated user entity
 */
export interface UserUpdateResponse {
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
  credentials?: Array<
    UserUpdateResponse.IamGoUserCredentialFederation | UserUpdateResponse.IamGoUserCredentialPassword
  >;

  /**
   * Delegated-grant count for this user. Populated only when `expand[]=grant_count`
   * is set on the listing endpoint.
   */
  grant_count?: number;

  /**
   * Groups this user belongs to within the zone. Populated only when
   * `expand[]=groups` is set on the listing endpoint.
   */
  groups?: Array<UserUpdateResponse.Group>;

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
  role_assignments?: Array<UserUpdateResponse.RoleAssignment>;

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

export namespace UserUpdateResponse {
  /**
   * Federation credential: the user authenticates through an identity provider.
   */
  export interface IamGoUserCredentialFederation {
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
     * The identity provider backing this credential. Populated only when the provider
     * expansion is requested (`expand[]=provider` on the user credentials list, or the
     * deprecated `expand[]=credentials.provider` on users) and the credential
     * references an existing provider.
     */
    provider?: IamGoUserCredentialFederation.Provider;

    /**
     * Subject identifier from the identity provider.
     */
    subject?: string;
  }

  export namespace IamGoUserCredentialFederation {
    /**
     * The identity provider backing this credential. Populated only when the provider
     * expansion is requested (`expand[]=provider` on the user credentials list, or the
     * deprecated `expand[]=credentials.provider` on users) and the credential
     * references an existing provider.
     */
    export interface Provider {
      id: string;

      created_at: string;

      identifier: string;

      name: string;

      organization_id: string;

      owner_type: 'platform' | 'customer';

      slug: string;

      updated_at: string;

      zone_id: string;

      client_id?: string | null;

      client_secret_set?: boolean;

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
  }

  /**
   * Password credential: the user authenticates with email and password. The email
   * lives on the user.
   */
  export interface IamGoUserCredentialPassword {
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

export interface UserListResponse {
  items: Array<UserListResponse.Item>;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: UserListResponse.Pagination;
}

export namespace UserListResponse {
  /**
   * An authenticated user entity
   */
  export interface Item {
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
    credentials?: Array<Item.IamGoUserCredentialFederation | Item.IamGoUserCredentialPassword>;

    /**
     * Delegated-grant count for this user. Populated only when `expand[]=grant_count`
     * is set on the listing endpoint.
     */
    grant_count?: number;

    /**
     * Groups this user belongs to within the zone. Populated only when
     * `expand[]=groups` is set on the listing endpoint.
     */
    groups?: Array<Item.Group>;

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
    role_assignments?: Array<Item.RoleAssignment>;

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

  export namespace Item {
    /**
     * Federation credential: the user authenticates through an identity provider.
     */
    export interface IamGoUserCredentialFederation {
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
       * The identity provider backing this credential. Populated only when the provider
       * expansion is requested (`expand[]=provider` on the user credentials list, or the
       * deprecated `expand[]=credentials.provider` on users) and the credential
       * references an existing provider.
       */
      provider?: IamGoUserCredentialFederation.Provider;

      /**
       * Subject identifier from the identity provider.
       */
      subject?: string;
    }

    export namespace IamGoUserCredentialFederation {
      /**
       * The identity provider backing this credential. Populated only when the provider
       * expansion is requested (`expand[]=provider` on the user credentials list, or the
       * deprecated `expand[]=credentials.provider` on users) and the credential
       * references an existing provider.
       */
      export interface Provider {
        id: string;

        created_at: string;

        identifier: string;

        name: string;

        organization_id: string;

        owner_type: 'platform' | 'customer';

        slug: string;

        updated_at: string;

        zone_id: string;

        client_id?: string | null;

        client_secret_set?: boolean;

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
    }

    /**
     * Password credential: the user authenticates with email and password. The email
     * lives on the user.
     */
    export interface IamGoUserCredentialPassword {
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

export interface UserRetrieveParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Query param
   */
  expand?: Array<'role-assignments' | 'groups' | 'credentials' | 'credentials.provider'>;

  /**
   * Query param
   */
  role_source?: 'user' | 'group' | 'all';
}

export interface UserUpdateParams {
  /**
   * Path param
   */
  zoneId: string;

  /**
   * Body param: Zone-scoped user identifier
   */
  identifier?: string;

  /**
   * Body param: Status of the user. Set to `disabled` to prevent the user from
   * authenticating and revoke their active sessions, or `active` to re-enable.
   */
  status?: 'active' | 'disabled';
}

export interface UserListParams {
  after?: string;

  before?: string;

  expand?: Array<
    | 'total_count'
    | 'session_count'
    | 'grant_count'
    | 'role-assignments'
    | 'groups'
    | 'credentials'
    | 'credentials.provider'
  >;

  'filter[email]'?: Array<string>;

  'filter[external]'?: boolean;

  'filter[groups]'?: Array<string>;

  'filter[id]'?: Array<string>;

  'filter[identifier]'?: Array<string>;

  'filter[issuer]'?: Array<string>;

  'filter[role_scope]'?: 'unscoped' | 'scoped';

  'filter[role]'?: Array<string>;

  'filter[role][ne]'?: Array<string>;

  'filter[subject]'?: Array<string>;

  limit?: number;

  query?: Array<string>;

  'query[email]'?: Array<string>;

  'query[subject]'?: Array<string>;

  role_source?: 'user' | 'group' | 'all';

  sort?: string;
}

export interface UserDeleteParams {
  zoneId: string;
}

Users.Roles = Roles;

export declare namespace Users {
  export {
    type User as User,
    type UserRetrieveResponse as UserRetrieveResponse,
    type UserUpdateResponse as UserUpdateResponse,
    type UserListResponse as UserListResponse,
    type UserRetrieveParams as UserRetrieveParams,
    type UserUpdateParams as UserUpdateParams,
    type UserListParams as UserListParams,
    type UserDeleteParams as UserDeleteParams,
  };

  export {
    Roles as Roles,
    type RolesAPIRoleAssignment as RoleAssignment,
    type RoleAssignmentCreate as RoleAssignmentCreate,
    type RoleListResponse as RoleListResponse,
    type RoleAssignResponse as RoleAssignResponse,
    type RoleListParams as RoleListParams,
    type RoleAssignParams as RoleAssignParams,
    type RoleRevokeParams as RoleRevokeParams,
  };
}
