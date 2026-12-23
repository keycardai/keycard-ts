// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ApplicationCredentialsAPI from './application-credentials';
import {
  ApplicationCredentialCreateParams,
  ApplicationCredentialCreateResponse,
  ApplicationCredentialDeleteParams,
  ApplicationCredentialListParams,
  ApplicationCredentialListResponse,
  ApplicationCredentialRetrieveParams,
  ApplicationCredentialUpdateParams,
  ApplicationCredentials,
  BaseFields,
  Credential,
  Password,
  Public,
  PublicKey,
  Token,
  URL,
} from './application-credentials';
import * as DelegatedGrantsAPI from './delegated-grants';
import {
  DelegatedGrantDeleteParams,
  DelegatedGrantListParams,
  DelegatedGrantListResponse,
  DelegatedGrantRetrieveParams,
  DelegatedGrantUpdateParams,
  DelegatedGrants,
  Grant,
} from './delegated-grants';
import * as PolicyBindingsAPI from './policy-bindings';
import {
  PolicyBindingDeleteParams,
  PolicyBindingListParams,
  PolicyBindingListResponse,
  PolicyBindingRetrieveMetricsParams,
  PolicyBindingRetrieveMetricsResponse,
  PolicyBindingRetrieveParams,
  PolicyBindingSetParams,
  PolicyBindings,
  PolicySetBinding,
} from './policy-bindings';
import * as PolicyEvaluationsAPI from './policy-evaluations';
import {
  PolicyEvaluationCreateParams,
  PolicyEvaluationCreateResponse,
  PolicyEvaluationListRequestsParams,
  PolicyEvaluationListRequestsResponse,
  PolicyEvaluations,
} from './policy-evaluations';
import * as PolicySchemasAPI from './policy-schemas';
import {
  PolicySchemaListParams,
  PolicySchemaListResponse,
  PolicySchemaRetrieveParams,
  PolicySchemaSetDefaultParams,
  PolicySchemas,
  SchemaVersion,
  SchemaVersionWithZoneInfo,
} from './policy-schemas';
import * as PolicyValidationsAPI from './policy-validations';
import {
  PolicyValidationCreateParams,
  PolicyValidationCreateResponse,
  PolicyValidations,
} from './policy-validations';
import * as ProvidersAPI from './providers';
import {
  Provider,
  ProviderCreateParams,
  ProviderDeleteParams,
  ProviderListParams,
  ProviderListResponse,
  ProviderRetrieveParams,
  ProviderUpdateParams,
  ProviderValidateParams,
  Providers,
  ValidationResult,
} from './providers';
import * as ResourcesAPI from './resources';
import {
  ResourceCreateParams,
  ResourceDeleteParams,
  ResourceListParams,
  ResourceListResponse,
  ResourceRetrieveParams,
  ResourceUpdateParams,
  Resources,
} from './resources';
import * as RolesAPI from './roles';
import {
  Role,
  RoleCreate,
  RoleCreateParams,
  RoleDeleteParams,
  RoleListParams,
  RoleListResponse,
  RoleRetrieveParams,
  RoleUpdate,
  RoleUpdateParams,
  Roles,
} from './roles';
import * as SecretsAPI from './secrets';
import {
  Secret,
  SecretCreateParams,
  SecretDeleteParams,
  SecretListParams,
  SecretListResponse,
  SecretPasswordFields,
  SecretRetrieveParams,
  SecretRetrieveResponse,
  SecretTokenFields,
  SecretUpdateParams,
  Secrets,
} from './secrets';
import * as SessionsAPI from './sessions';
import {
  Session,
  SessionDeleteParams,
  SessionListParams,
  SessionListResponse,
  SessionRetrieveParams,
  SessionUpdateParams,
  Sessions,
} from './sessions';
import * as UserAgentsAPI from './user-agents';
import {
  UserAgent,
  UserAgentListParams,
  UserAgentListResponse,
  UserAgentRetrieveParams,
  UserAgents,
} from './user-agents';
import * as ApplicationsAPI from './applications/applications';
import {
  Application,
  ApplicationCreateParams,
  ApplicationDeleteParams,
  ApplicationListCredentialsParams,
  ApplicationListCredentialsResponse,
  ApplicationListParams,
  ApplicationListResourcesParams,
  ApplicationListResourcesResponse,
  ApplicationListResponse,
  ApplicationRetrieveParams,
  ApplicationTrait,
  ApplicationUpdateParams,
  Applications,
  Metadata,
  MetadataUpdate,
} from './applications/applications';
import * as GroupsAPI from './groups/groups';
import {
  Group,
  GroupCreate,
  GroupCreateParams,
  GroupDeleteParams,
  GroupListParams,
  GroupListResponse,
  GroupRetrieveParams,
  GroupUpdate,
  GroupUpdateParams,
  Groups,
} from './groups/groups';
import * as PoliciesAPI from './policies/policies';
import {
  Policies,
  Policy,
  PolicyArchiveParams,
  PolicyCreateParams,
  PolicyDraft,
  PolicyListParams,
  PolicyListResponse,
  PolicyRetrieveParams,
  PolicyUpdateParams,
} from './policies/policies';
import * as PolicySetsAPI from './policy-sets/policy-sets';
import {
  Attestation,
  AttestationStatement,
  PolicySet,
  PolicySetArchiveParams,
  PolicySetCloneParams,
  PolicySetCloneResponse,
  PolicySetCreateParams,
  PolicySetDraft,
  PolicySetListParams,
  PolicySetListResponse,
  PolicySetManifest,
  PolicySetManifestEntry,
  PolicySetRetrieveParams,
  PolicySetUpdateParams,
  PolicySetWithBinding,
  PolicySets,
} from './policy-sets/policy-sets';
import * as UsersAPI from './users/users';
import {
  User,
  UserDeleteParams,
  UserListParams,
  UserListResponse,
  UserRetrieveParams,
  UserRetrieveResponse,
  UserUpdateParams,
  UserUpdateResponse,
  Users,
} from './users/users';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Zones extends APIResource {
  applications: ApplicationsAPI.Applications = new ApplicationsAPI.Applications(this._client);
  applicationCredentials: ApplicationCredentialsAPI.ApplicationCredentials =
    new ApplicationCredentialsAPI.ApplicationCredentials(this._client);
  delegatedGrants: DelegatedGrantsAPI.DelegatedGrants = new DelegatedGrantsAPI.DelegatedGrants(this._client);
  providers: ProvidersAPI.Providers = new ProvidersAPI.Providers(this._client);
  resources: ResourcesAPI.Resources = new ResourcesAPI.Resources(this._client);
  sessions: SessionsAPI.Sessions = new SessionsAPI.Sessions(this._client);
  userAgents: UserAgentsAPI.UserAgents = new UserAgentsAPI.UserAgents(this._client);
  users: UsersAPI.Users = new UsersAPI.Users(this._client);
  roles: RolesAPI.Roles = new RolesAPI.Roles(this._client);
  groups: GroupsAPI.Groups = new GroupsAPI.Groups(this._client);
  secrets: SecretsAPI.Secrets = new SecretsAPI.Secrets(this._client);
  policySchemas: PolicySchemasAPI.PolicySchemas = new PolicySchemasAPI.PolicySchemas(this._client);
  policies: PoliciesAPI.Policies = new PoliciesAPI.Policies(this._client);
  policySets: PolicySetsAPI.PolicySets = new PolicySetsAPI.PolicySets(this._client);
  policyBindings: PolicyBindingsAPI.PolicyBindings = new PolicyBindingsAPI.PolicyBindings(this._client);
  policyValidations: PolicyValidationsAPI.PolicyValidations = new PolicyValidationsAPI.PolicyValidations(
    this._client,
  );
  policyEvaluations: PolicyEvaluationsAPI.PolicyEvaluations = new PolicyEvaluationsAPI.PolicyEvaluations(
    this._client,
  );

  /**
   * Creates a new zone for the authenticated organization. A zone is an isolated
   * environment for IAM resources.
   */
  create(body: ZoneCreateParams, options?: RequestOptions): APIPromise<Zone> {
    return this._client.post('/zones', { body, ...options });
  }

  /**
   * Returns details of a specific zone by ID
   */
  retrieve(
    zoneID: string,
    query: ZoneRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Zone> {
    return this._client.get(path`/zones/${zoneID}`, { query, ...options });
  }

  /**
   * Updates a zone's configuration (partial update)
   */
  update(
    zoneID: string,
    body: ZoneUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Zone> {
    return this._client.patch(path`/zones/${zoneID}`, { body, ...options });
  }

  /**
   * Returns a list of zones for the authenticated organization. Cursor pagination
   * via `after`/`before` and `limit`, plus `expand[]=total_count`, name substring
   * search, and `sort`, are supported on every request. `filter[permission][in]`
   * narrows the list to zones where the caller holds at least one of the given
   * permissions.
   */
  list(
    query: ZoneListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ZoneListResponse> {
    return this._client.get('/zones', { query, ...options });
  }

  /**
   * Permanently deletes a zone and all its associated resources
   */
  delete(zoneID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/zones/${zoneID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * AWS KMS configuration for zone encryption. When not specified, the default
 * Keycard Cloud encryption key will be used.
 */
export interface EncryptionKeyAwsKmsConfig {
  /**
   * AWS KMS Key ARN for encrypting the zone's data
   */
  arn: string;

  type: 'aws';
}

/**
 * Pagination information
 */
export interface PageInfoPagination {
  /**
   * Whether there are more items after the current page
   */
  has_next_page: boolean;

  /**
   * Whether there are items before the current page
   */
  has_previous_page: boolean;

  /**
   * Cursor pointing to the last item in the current page
   */
  end_cursor?: string | null;

  /**
   * Cursor pointing to the first item in the current page
   */
  start_cursor?: string | null;
}

/**
 * A zone for organizing resources within an organization
 */
export interface Zone {
  /**
   * Unique identifier of the zone
   */
  id: string;

  /**
   * Entity creation timestamp
   */
  created_at: string;

  /**
   * Whether external directory sync (SCIM) is enabled for this zone. Required to
   * create external sync tokens.
   */
  external_sync_enabled: boolean;

  /**
   * Human-readable name
   */
  name: string;

  /**
   * Organization that owns this zone
   */
  organization_id: string;

  /**
   * Who owns this zone. Platform-owned zones cannot be modified via API.
   */
  owner_type: 'platform' | 'customer';

  /**
   * Protocol configuration for a zone
   */
  protocols: Zone.Protocols;

  /**
   * URL-safe identifier, unique within the zone
   */
  slug: string;

  /**
   * Entity update timestamp
   */
  updated_at: string;

  /**
   * Application ID configured as the default MCP Gateway for the zone
   */
  default_mcp_gateway_application_id?: string;

  /**
   * Resource ID configured as the default resource for the zone
   */
  default_resource_id?: string;

  /**
   * Human-readable description
   */
  description?: string | null;

  /**
   * AWS KMS configuration for zone encryption. When not specified, the default
   * Keycard Cloud encryption key will be used.
   */
  encryption_key?: EncryptionKeyAwsKmsConfig;

  /**
   * Permissions granted to the authenticated principal. Only populated when
   * expand[]=permissions query parameter is provided. Keys are resource types,
   * values are objects mapping action names to boolean values.
   */
  permissions?: { [key: string]: { [key: string]: boolean } };

  /**
   * Provider ID configured for user login
   */
  user_identity_provider_id?: string;
}

export namespace Zone {
  /**
   * Protocol configuration for a zone
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration for a zone
     */
    oauth2: Protocols.Oauth2;

    /**
     * OpenID Connect protocol configuration for a zone
     */
    openid: Protocols.Openid;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration for a zone
     */
    export interface Oauth2 {
      /**
       * OAuth 2.0 authorization endpoint
       */
      authorization_endpoint: string;

      /**
       * OAuth 2.0 Authorization Server Metadata endpoint
       * (.well-known/oauth-authorization-server)
       */
      authorization_server_metadata: string;

      /**
       * Maximum age of a background session.
       */
      background_session_max_lifetime_seconds: number;

      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      cimd: Oauth2.Cimd;

      /**
       * Whether Dynamic Client Registration is enabled
       */
      dcr_enabled: boolean;

      /**
       * OAuth 2.0 issuer identifier
       */
      issuer: string;

      /**
       * JSON Web Key Set endpoint
       */
      jwks_uri: string;

      /**
       * Whether PKCE is required for authorization code flows
       */
      pkce_required: boolean;

      /**
       * OAuth 2.0 redirect URI for this zone
       */
      redirect_uri: string;

      /**
       * OAuth 2.0 Dynamic Client Registration endpoint
       */
      registration_endpoint: string;

      /**
       * Maximum age of a regular session.
       */
      session_max_lifetime_seconds: number;

      /**
       * OAuth 2.0 token endpoint
       */
      token_endpoint: string;
    }

    export namespace Oauth2 {
      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      export interface Cimd {
        /**
         * Allowlist for CIMD client_id URLs. Each entry is an exact URL, a wildcard origin
         * with a single _ replacing one subdomain label (e.g. https://_.example.com
         * matches https://app.example.com but not https://a.b.example.com), or the literal
         * _ to allow any client. Only one _ is permitted per entry.
         */
        allowed_client_ids: Array<string>;

        /**
         * Whether CIMD auto-provisioning is enabled for unregistered URL-based clients
         */
        enabled: boolean;
      }
    }

    /**
     * OpenID Connect protocol configuration for a zone
     */
    export interface Openid {
      /**
       * OpenID Connect Provider Configuration endpoint
       * (.well-known/openid-configuration)
       */
      provider_configuration: string;

      /**
       * OpenID Connect UserInfo endpoint
       */
      userinfo_endpoint: string;
    }
  }
}

export interface ZoneListResponse {
  items: Array<Zone>;

  /**
   * @deprecated Pagination information
   */
  page_info: PageInfoPagination;

  /**
   * Cursor-based pagination metadata returned alongside a list of results
   */
  pagination: ZoneListResponse.Pagination;
}

export namespace ZoneListResponse {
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

export interface ZoneCreateParams {
  /**
   * Human-readable name. Must not contain HTML tags (e.g. `<script>`, `<div>`) or
   * control characters.
   */
  name: string;

  /**
   * Assign a default MCP Gateway application to the zone
   */
  default_mcp_gateway_application?: boolean;

  /**
   * Human-readable description. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  description?: string | null;

  /**
   * AWS KMS configuration for zone encryption. When not specified, the default
   * Keycard Cloud encryption key will be used.
   */
  encryption_key?: EncryptionKeyAwsKmsConfig;

  /**
   * Target organization ID. Required for platform principals (whose tokens carry no
   * organization claim); for organization-scoped principals it is optional and must
   * match the authenticated organization if supplied.
   */
  organization_id?: string;

  /**
   * Protocol configuration for zone creation
   */
  protocols?: ZoneCreateParams.Protocols;
}

export namespace ZoneCreateParams {
  /**
   * Protocol configuration for zone creation
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration for zone creation
     */
    oauth2?: Protocols.Oauth2;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration for zone creation
     */
    export interface Oauth2 {
      /**
       * Maximum age of a background session. Range: 1 hour to 1 year. Default: 90 days.
       */
      background_session_max_lifetime_seconds?: number;

      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      cimd?: Oauth2.Cimd;

      /**
       * Whether Dynamic Client Registration is enabled
       */
      dcr_enabled?: boolean;

      /**
       * Whether PKCE is required for authorization code flows
       */
      pkce_required?: boolean;

      /**
       * Maximum age of a regular session. Range: 1 hour to 1 year. Default: 24 hours.
       */
      session_max_lifetime_seconds?: number;
    }

    export namespace Oauth2 {
      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      export interface Cimd {
        /**
         * Allowlist for CIMD client_id URLs. Each entry is an exact URL, a wildcard origin
         * with a single _ replacing one subdomain label (e.g. https://_.example.com
         * matches https://app.example.com but not https://a.b.example.com), or the literal
         * _ to allow any client. Only one _ is permitted per entry.
         */
        allowed_client_ids: Array<string>;

        /**
         * Whether CIMD auto-provisioning is enabled for unregistered URL-based clients
         */
        enabled: boolean;
      }
    }
  }
}

export interface ZoneRetrieveParams {
  'expand[]'?: 'permissions' | Array<'permissions'>;
}

export interface ZoneUpdateParams {
  /**
   * Application ID configured as the default MCP Gateway for the zone (set to null
   * to unset)
   */
  default_mcp_gateway_application_id?: string | null;

  /**
   * Resource ID to configure as the default resource for the zone (set to null to
   * unset)
   */
  default_resource_id?: string | null;

  /**
   * Human-readable description. Must not contain HTML tags (e.g. `<script>`,
   * `<div>`) or control characters.
   */
  description?: string | null;

  /**
   * AWS KMS configuration for zone encryption update (set to null to remove
   * customer-managed key and revert to default)
   */
  encryption_key?: ZoneUpdateParams.EncryptionKey | null;

  /**
   * Turns external directory sync (SCIM) on or off for this zone. Required to create
   * external sync tokens.
   */
  external_sync_enabled?: boolean;

  /**
   * Human-readable name. Must not contain HTML tags (e.g. `<script>`, `<div>`) or
   * control characters.
   */
  name?: string;

  /**
   * Protocol configuration update for a zone (partial update)
   */
  protocols?: ZoneUpdateParams.Protocols | null;

  /**
   * Provider ID to configure for user login (set to null to unset)
   */
  user_identity_provider_id?: string | null;
}

export namespace ZoneUpdateParams {
  /**
   * AWS KMS configuration for zone encryption update (set to null to remove
   * customer-managed key and revert to default)
   */
  export interface EncryptionKey {
    /**
     * AWS KMS Key ARN for encrypting the zone's data
     */
    arn: string;

    type: 'aws';
  }

  /**
   * Protocol configuration update for a zone (partial update)
   */
  export interface Protocols {
    /**
     * OAuth 2.0 protocol configuration update for a zone (partial update)
     */
    oauth2?: Protocols.Oauth2;
  }

  export namespace Protocols {
    /**
     * OAuth 2.0 protocol configuration update for a zone (partial update)
     */
    export interface Oauth2 {
      /**
       * Maximum age of a background session. Range: 1 hour to 1 year. Default: 90 days.
       */
      background_session_max_lifetime_seconds?: number | null;

      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      cimd?: Oauth2.Cimd;

      /**
       * Whether Dynamic Client Registration is enabled
       */
      dcr_enabled?: boolean | null;

      /**
       * Whether PKCE is required for authorization code flows
       */
      pkce_required?: boolean | null;

      /**
       * Maximum age of a regular session. Range: 1 hour to 1 year. Default: 24 hours.
       */
      session_max_lifetime_seconds?: number | null;
    }

    export namespace Oauth2 {
      /**
       * Client ID Metadata Document auto-provisioning configuration
       */
      export interface Cimd {
        /**
         * Allowlist for CIMD client_id URLs. Each entry is an exact URL, a wildcard origin
         * with a single _ replacing one subdomain label (e.g. https://_.example.com
         * matches https://app.example.com but not https://a.b.example.com), or the literal
         * _ to allow any client. Only one _ is permitted per entry.
         */
        allowed_client_ids: Array<string>;

        /**
         * Whether CIMD auto-provisioning is enabled for unregistered URL-based clients
         */
        enabled: boolean;
      }
    }
  }
}

export interface ZoneListParams {
  /**
   * Cursor for forward pagination
   */
  after?: string;

  /**
   * Cursor for backward pagination
   */
  before?: string;

  cursor?: string;

  'expand[]'?: 'total_count' | 'permissions' | Array<'total_count' | 'permissions'>;

  'filter[organization_id]'?: string;

  /**
   * Only return zones where the caller is allowed ANY of these permissions
   * (`<resource_type>:<action>`, e.g. `applications:list`). Repeatable (one
   * permission per occurrence); values are unioned, max 20 (a stricter cap than the
   * authorization service's 50). The accessible zone set is resolved by the
   * authorization service and composes with cursor pagination, search, sort and
   * `expand[]=total_count`. Malformed values are a 400.
   */
  'filter[permission][in]'?: string | Array<string>;

  /**
   * Maximum number of items to return
   */
  limit?: number;

  slug?: string;
}

Zones.Applications = Applications;
Zones.ApplicationCredentials = ApplicationCredentials;
Zones.DelegatedGrants = DelegatedGrants;
Zones.Providers = Providers;
Zones.Resources = Resources;
Zones.Sessions = Sessions;
Zones.UserAgents = UserAgents;
Zones.Users = Users;
Zones.Roles = Roles;
Zones.Groups = Groups;
Zones.Secrets = Secrets;
Zones.PolicySchemas = PolicySchemas;
Zones.Policies = Policies;
Zones.PolicySets = PolicySets;
Zones.PolicyBindings = PolicyBindings;
Zones.PolicyValidations = PolicyValidations;
Zones.PolicyEvaluations = PolicyEvaluations;

export declare namespace Zones {
  export {
    type EncryptionKeyAwsKmsConfig as EncryptionKeyAwsKmsConfig,
    type PageInfoPagination as PageInfoPagination,
    type Zone as Zone,
    type ZoneListResponse as ZoneListResponse,
    type ZoneCreateParams as ZoneCreateParams,
    type ZoneRetrieveParams as ZoneRetrieveParams,
    type ZoneUpdateParams as ZoneUpdateParams,
    type ZoneListParams as ZoneListParams,
  };

  export {
    Applications as Applications,
    type Application as Application,
    type ApplicationTrait as ApplicationTrait,
    type Metadata as Metadata,
    type MetadataUpdate as MetadataUpdate,
    type ApplicationListResponse as ApplicationListResponse,
    type ApplicationListCredentialsResponse as ApplicationListCredentialsResponse,
    type ApplicationListResourcesResponse as ApplicationListResourcesResponse,
    type ApplicationCreateParams as ApplicationCreateParams,
    type ApplicationRetrieveParams as ApplicationRetrieveParams,
    type ApplicationUpdateParams as ApplicationUpdateParams,
    type ApplicationListParams as ApplicationListParams,
    type ApplicationDeleteParams as ApplicationDeleteParams,
    type ApplicationListCredentialsParams as ApplicationListCredentialsParams,
    type ApplicationListResourcesParams as ApplicationListResourcesParams,
  };

  export {
    ApplicationCredentials as ApplicationCredentials,
    type BaseFields as BaseFields,
    type Credential as Credential,
    type Password as Password,
    type Public as Public,
    type PublicKey as PublicKey,
    type Token as Token,
    type URL as URL,
    type ApplicationCredentialCreateResponse as ApplicationCredentialCreateResponse,
    type ApplicationCredentialListResponse as ApplicationCredentialListResponse,
    type ApplicationCredentialCreateParams as ApplicationCredentialCreateParams,
    type ApplicationCredentialRetrieveParams as ApplicationCredentialRetrieveParams,
    type ApplicationCredentialUpdateParams as ApplicationCredentialUpdateParams,
    type ApplicationCredentialListParams as ApplicationCredentialListParams,
    type ApplicationCredentialDeleteParams as ApplicationCredentialDeleteParams,
  };

  export {
    DelegatedGrants as DelegatedGrants,
    type Grant as Grant,
    type DelegatedGrantListResponse as DelegatedGrantListResponse,
    type DelegatedGrantRetrieveParams as DelegatedGrantRetrieveParams,
    type DelegatedGrantUpdateParams as DelegatedGrantUpdateParams,
    type DelegatedGrantListParams as DelegatedGrantListParams,
    type DelegatedGrantDeleteParams as DelegatedGrantDeleteParams,
  };

  export {
    Providers as Providers,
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

  export {
    Resources as Resources,
    type ResourceListResponse as ResourceListResponse,
    type ResourceCreateParams as ResourceCreateParams,
    type ResourceRetrieveParams as ResourceRetrieveParams,
    type ResourceUpdateParams as ResourceUpdateParams,
    type ResourceListParams as ResourceListParams,
    type ResourceDeleteParams as ResourceDeleteParams,
  };

  export {
    Sessions as Sessions,
    type Session as Session,
    type SessionListResponse as SessionListResponse,
    type SessionRetrieveParams as SessionRetrieveParams,
    type SessionUpdateParams as SessionUpdateParams,
    type SessionListParams as SessionListParams,
    type SessionDeleteParams as SessionDeleteParams,
  };

  export {
    UserAgents as UserAgents,
    type UserAgent as UserAgent,
    type UserAgentListResponse as UserAgentListResponse,
    type UserAgentRetrieveParams as UserAgentRetrieveParams,
    type UserAgentListParams as UserAgentListParams,
  };

  export {
    Users as Users,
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
    type Role as Role,
    type RoleCreate as RoleCreate,
    type RoleUpdate as RoleUpdate,
    type RoleListResponse as RoleListResponse,
    type RoleCreateParams as RoleCreateParams,
    type RoleRetrieveParams as RoleRetrieveParams,
    type RoleUpdateParams as RoleUpdateParams,
    type RoleListParams as RoleListParams,
    type RoleDeleteParams as RoleDeleteParams,
  };

  export {
    Groups as Groups,
    type Group as Group,
    type GroupCreate as GroupCreate,
    type GroupUpdate as GroupUpdate,
    type GroupListResponse as GroupListResponse,
    type GroupCreateParams as GroupCreateParams,
    type GroupRetrieveParams as GroupRetrieveParams,
    type GroupUpdateParams as GroupUpdateParams,
    type GroupListParams as GroupListParams,
    type GroupDeleteParams as GroupDeleteParams,
  };

  export {
    Secrets as Secrets,
    type Secret as Secret,
    type SecretPasswordFields as SecretPasswordFields,
    type SecretTokenFields as SecretTokenFields,
    type SecretRetrieveResponse as SecretRetrieveResponse,
    type SecretListResponse as SecretListResponse,
    type SecretCreateParams as SecretCreateParams,
    type SecretRetrieveParams as SecretRetrieveParams,
    type SecretUpdateParams as SecretUpdateParams,
    type SecretListParams as SecretListParams,
    type SecretDeleteParams as SecretDeleteParams,
  };

  export {
    PolicySchemas as PolicySchemas,
    type SchemaVersion as SchemaVersion,
    type SchemaVersionWithZoneInfo as SchemaVersionWithZoneInfo,
    type PolicySchemaListResponse as PolicySchemaListResponse,
    type PolicySchemaRetrieveParams as PolicySchemaRetrieveParams,
    type PolicySchemaListParams as PolicySchemaListParams,
    type PolicySchemaSetDefaultParams as PolicySchemaSetDefaultParams,
  };

  export {
    Policies as Policies,
    type Policy as Policy,
    type PolicyDraft as PolicyDraft,
    type PolicyListResponse as PolicyListResponse,
    type PolicyCreateParams as PolicyCreateParams,
    type PolicyRetrieveParams as PolicyRetrieveParams,
    type PolicyUpdateParams as PolicyUpdateParams,
    type PolicyListParams as PolicyListParams,
    type PolicyArchiveParams as PolicyArchiveParams,
  };

  export {
    PolicySets as PolicySets,
    type Attestation as Attestation,
    type AttestationStatement as AttestationStatement,
    type PolicySet as PolicySet,
    type PolicySetDraft as PolicySetDraft,
    type PolicySetManifest as PolicySetManifest,
    type PolicySetManifestEntry as PolicySetManifestEntry,
    type PolicySetWithBinding as PolicySetWithBinding,
    type PolicySetListResponse as PolicySetListResponse,
    type PolicySetCloneResponse as PolicySetCloneResponse,
    type PolicySetCreateParams as PolicySetCreateParams,
    type PolicySetRetrieveParams as PolicySetRetrieveParams,
    type PolicySetUpdateParams as PolicySetUpdateParams,
    type PolicySetListParams as PolicySetListParams,
    type PolicySetArchiveParams as PolicySetArchiveParams,
    type PolicySetCloneParams as PolicySetCloneParams,
  };

  export {
    PolicyBindings as PolicyBindings,
    type PolicySetBinding as PolicySetBinding,
    type PolicyBindingListResponse as PolicyBindingListResponse,
    type PolicyBindingRetrieveMetricsResponse as PolicyBindingRetrieveMetricsResponse,
    type PolicyBindingRetrieveParams as PolicyBindingRetrieveParams,
    type PolicyBindingListParams as PolicyBindingListParams,
    type PolicyBindingDeleteParams as PolicyBindingDeleteParams,
    type PolicyBindingRetrieveMetricsParams as PolicyBindingRetrieveMetricsParams,
    type PolicyBindingSetParams as PolicyBindingSetParams,
  };

  export {
    PolicyValidations as PolicyValidations,
    type PolicyValidationCreateResponse as PolicyValidationCreateResponse,
    type PolicyValidationCreateParams as PolicyValidationCreateParams,
  };

  export {
    PolicyEvaluations as PolicyEvaluations,
    type PolicyEvaluationCreateResponse as PolicyEvaluationCreateResponse,
    type PolicyEvaluationListRequestsResponse as PolicyEvaluationListRequestsResponse,
    type PolicyEvaluationCreateParams as PolicyEvaluationCreateParams,
    type PolicyEvaluationListRequestsParams as PolicyEvaluationListRequestsParams,
  };
}
