---
sidebar_position: 16
sidebar_label: "KloEnums"
title: "PROCIFY API: KloEnums"
toc_max_heading_level: 3
---

# PROCIFY API: KloEnums

## Interfaces

### Interface AIServerResponse

##### Properties

| Name               | Type           | Attributes   | Description |
|--------------------|----------------|--------------|-------------|
| data               | any            |              | @@@         |
| isWorkFlowComplete | boolean        |              | @@@         |
| seat_info          | @@@            | \<Optional\> | @@@         |
| sessionTitle       | string         | \<Optional\> | @@@         |
| threadId           | string         |              | @@@         |
| type               | AIResponseType |              | @@@         |

### Interface FCMPayload

##### Properties

| Name         | Type   | Attributes   | Description |
|--------------|--------|--------------|-------------|
| EP           | string | \<Optional\> | @@@         |
| data         | @@@    | \<Optional\> | @@@         |
| from         | string | \<Optional\> | @@@         |
| messageId    | string | \<Optional\> | @@@         |
| notification | @@@    | \<Optional\> | @@@         |
| targetUserId | string | \<Optional\> | @@@         |
| userId       | string | \<Optional\> | @@@         |

### Interface NotificationClickInfo

##### Properties

| Name   | Type   | Attributes   | Description |
|--------|--------|--------------|-------------|
| action | string | \<Optional\> | @@@         |
| data   | @@@    |              | @@@         |
| type   | string | \<Optional\> | @@@         |

## Enumerations

### Enumeration ACCESS_KEY_TYPE

##### Enumeration Members

###### ORG_CONFIG

ORG_CONFIG: "ORG_CONFIG"

###### ROW_AUTH

ROW_AUTH: "ROW_AUTH"

### Enumeration AccountRole

##### Enumeration Members

###### member

member: "member"

###### projectmanager

projectmanager: "projectmanager"

###### superuser

superuser: "superuser"

### Enumeration AdmAllignAction

##### Enumeration Members

###### ALLIGN

ALLIGN: "ALLIGN"

###### CHECK_STATUS

CHECK_STATUS: "CHECK_STATUS"

### Enumeration AdmAppType

**Export**

##### Enumeration Members

###### ADMIN

ADMIN: "ADMIN"

###### APP

APP: "APP"

###### CORE

CORE: "CORE"

###### FW_APP

FW_APP: "FW_APP"

### Enumeration AdmTables

##### Enumeration Members

###### madm_app

madm_app: "madm_app"

###### madm_app_grp

madm_app_grp: "madm_app_grp"

###### madm_app_grp_item

madm_app_grp_item: "madm_app_grp_item"

###### madm_bp

madm_bp: "madm_bp"

###### madm_endpoint

madm_endpoint: "madm_endpoint"

###### madm_ep_apps

madm_ep_apps: "madm_ep_apps"

###### madm_manage_grp

madm_manage_grp: "madm_manage_grp"

###### madm_manage_grp_mapping

madm_manage_grp_mapping: "madm_manage_grp_mapping"

###### madm_mapping

madm_mapping: "madm_mapping"

###### madm_perm_grp_perms

madm_perm_grp_perms: "madm_perm_grp_perms"

###### madm_permission_grp

madm_permission_grp: "madm_permission_grp"

###### madm_role

madm_role: "madm_role"

###### madm_user

madm_user: "madm_user"

###### madm_user_access

madm_user_access: "madm_user_access"

###### madm_user_apps

madm_user_apps: "madm_user_apps"

###### madm_user_grp

madm_user_grp: "madm_user_grp"

###### madm_user_grp_item

madm_user_grp_item: "madm_user_grp_item"

###### madm_user_login

madm_user_login: "madm_user_login"

###### madm_user_perm_grp_mapping

madm_user_perm_grp_mapping: "madm_user_perm_grp_mapping"

###### madm_user_permissions

madm_user_permissions: "madm_user_permissions"

### Enumeration AIChatTypes

##### Enumeration Members

###### BUSINESS_AI

BUSINESS_AI: "B"

###### DEVELOPER_AI

DEVELOPER_AI: "D"

###### EMBEDDED_AI

EMBEDDED_AI: "E"

### Enumeration AILicenseStatus

##### Enumeration Members

###### INVALID

INVALID: "INVALID"

###### VALID

VALID: "VALID"

### Enumeration AIMessageType

##### Enumeration Members

###### AUTOSAVE

AUTOSAVE: "AUTOSAVE:"

###### CHART_INSTRUCTION

CHART_INSTRUCTION: "CHART_INSTRUCTION:"

###### CONTEXT_FOR_RESUMPTION

CONTEXT_FOR_RESUMPTION: "CONTEXT_FOR_RESUMPTION:"

###### CONTEXT_VH_DETAILS

CONTEXT_VH_DETAILS: "CONTEXT_VH_DETAILS:"

###### ENTITY_DATA

ENTITY_DATA: "ENTITY_DATA:"

###### GRID_MODIFICATION

GRID_MODIFICATION: "GRID_MODIFICATION:"

###### LLM_ERROR_MSG

LLM_ERROR_MSG: "LLM_ERROR_MSG:"

###### LLM_MESSAGE

LLM_MESSAGE: "LLM_MESSAGE:"

###### MISSING_FIELDS

MISSING_FIELDS: "MISSING_FIELDS:"

###### MISSING_FIELDS_MSG

MISSING_FIELDS_MSG: "MISSING_FIELDS_MSG:"

###### NAVIGATION_INSTRUCTION

NAVIGATION_INSTRUCTION: "NAVIGATION_INSTRUCTION:"

###### OBJECT_GENERATED

OBJECT_GENERATED: "OBJECT_GENERATED:"

###### REQUIRES_CLIENT_INPUT

REQUIRES_CLIENT_INPUT: "REQUIRES_CLIENT_INPUT:"

###### SEARCH_QUERY

SEARCH_QUERY: "SEARCH_QUERY:"

###### SIMPLE_AGENT_RESPONSE

SIMPLE_AGENT_RESPONSE: "SIMPLE_AGENT_RESPONSE:"

###### SIMPLE_RESPONSE

SIMPLE_RESPONSE: "SIMPLE_RESPONSE:"

###### TOOL_RESULTS

TOOL_RESULTS: "TOOL_RESULTS:"

###### USER_PROMPT_MESSAGE

USER_PROMPT_MESSAGE: "USER_PROMPT_MESSAGE:"

###### WORKFLOW_ABORTED

WORKFLOW_ABORTED: "WORKFLOW_ABORTED"

###### WORKFLOW_JSON

WORKFLOW_JSON: "WORKFLOW_JSON"

### Enumeration AIResponseType

##### Enumeration Members

###### ATTACHMENT_REQUEST

ATTACHMENT_REQUEST: "ATTACHMENT_REQUEST"

###### CHART

CHART: "CHART"

###### COMPOSITE

COMPOSITE: "COMPOSITE"

###### ERROR

ERROR: "ERROR"

###### GRID

GRID: "GRID"

###### MESSAGE

MESSAGE: "MESSAGE"

###### NAVIGATION

NAVIGATION: "NAVIGATION"

###### REQUIRES_CLIENT_INPUT

REQUIRES_CLIENT_INPUT: "REQUIRES_CLIENT_INPUT"

###### TOOL_RESULT

TOOL_RESULT: "TOOL_RESULT"

###### USER_PROMPT

USER_PROMPT: "USER_PROMPT"

###### VALIDATION_ERROR

VALIDATION_ERROR: "VALIDATION_ERROR"

###### WORKFLOW_ABORTED

WORKFLOW_ABORTED: "WORKFLOW_ABORTED"

### Enumeration AISeatType

##### Enumeration Members

###### STAR

STAR: "\*"

###### USER

USER: "user"

### Enumeration aiSystemAPIs

##### Enumeration Members

###### abortAIExecution

abortAIExecution: "abortAIExecution"

###### businessMessageStreaming

businessMessageStreaming: "businessMessageStreaming"

###### checkUserQuota

checkUserQuota: "checkUserQuota"

###### devAIOperation

devAIOperation: "devAIOperation"

###### devHealth

devHealth: "devHealth"

###### devMessageStreaming

devMessageStreaming: "devMessageStreaming"

###### embeddedMessage

embeddedMessage: "embeddedMessage"

###### health

health: "health"

###### message

message: "message"

###### recalculateVectorIndex

recalculateVectorIndex: "recalculateVectorIndex"

###### reportDevAITokens

reportDevAITokens: "reportDevAITokens"

### Enumeration AIUserQuotaStatus

##### Enumeration Members

###### ACTIVE

ACTIVE: "ACTIVE"

###### EXCEEDED

EXCEEDED: "EXCEEDED"

###### EXPIRED

EXPIRED: "EXPIRED"

###### NOT_ALLOCATED

NOT_ALLOCATED: "NOT_ALLOCATED"

### Enumeration AppUIType

##### Enumeration Members

###### DEFAULT

DEFAULT: 0

###### REACT

REACT: 1

### Enumeration AttachmentHandlerClass

##### Enumeration Members

###### DYNAMIC

DYNAMIC: "com.klobase.attachment.DynamicAttachmentHandler"

###### KLARION

KLARION: "com.klobase.attachment.KlarionAttachementHandler"

###### SAP

SAP: "com.klobase.attachment.SAPAttachmentHandler"

### Enumeration AttachmentStatus

##### Enumeration Members

###### DELETED

DELETED: "DELETED"

###### DELETE_ERROR

DELETE_ERROR: "DELETE_ERROR"

###### DELETE_REQUESTED

DELETE_REQUESTED: "DELETE_REQUESTED"

###### DELETING

DELETING: "DELETING"

###### DOWNLOADED

DOWNLOADED: "DOWNLOADED"

###### DOWNLOADING

DOWNLOADING: "DOWNLOADING"

###### DOWNLOAD_ERROR

DOWNLOAD_ERROR: "DOWNLOAD_ERROR"

###### DOWNLOAD_NOT_REQUESTED

DOWNLOAD_NOT_REQUESTED: "DOWNLOAD_NOT_REQUESTED"

###### DOWNLOAD_REQUESTED

DOWNLOAD_REQUESTED: "DOWNLOAD_REQUESTED"

###### NOT_AVAILABLE

NOT_AVAILABLE: "NOT_AVAILABLE"

###### NO_FILES

NO_FILES: "NO_FILES"

###### PARENT_SUCCESS_TEMP

PARENT_SUCCESS_TEMP: "PARENT_SUCCESS_TEMP"

###### PERMANENT

PERMANENT: "PERMANENT"

###### PROCESS_IN_ERROR_QUEUE_DELETE

PROCESS_IN_ERROR_QUEUE_DELETE: "PROCESS_IN_ERROR_QUEUE_DELETE"

###### PROCESS_IN_ERROR_QUEUE_UPLOAD

PROCESS_IN_ERROR_QUEUE_UPLOAD: "PROCESS_IN_ERROR_QUEUE_UPLOAD"

###### SCHEDULER_DELETED

SCHEDULER_DELETED: "SCHEDULER_DELETED"

###### TEMP

TEMP: "TEMP"

###### UNKNOWN

UNKNOWN: "UNKNOWN"

###### UPLOADED

UPLOADED: "UPLOADED"

###### UPLOADING

UPLOADING: "UPLOADING"

###### UPLOAD_ERROR

UPLOAD_ERROR: "UPLOAD_ERROR"

###### UPLOAD_REQUESTED

UPLOAD_REQUESTED: "UPLOAD_REQUESTED"

### Enumeration AttachmentStorageType

##### Enumeration Members

###### FILESYSTEM

FILESYSTEM: "filesystem"

###### S3

S3: "S3"

### Enumeration BOType

##### Enumeration Members

###### Persistent

Persistent: "Persistent"

###### Transient

Transient: "Transient"

### Enumeration BUSY_CATEGORY

##### Enumeration Members

###### EXECUTE

EXECUTE: "EXECUTE"

### Enumeration CACHE_LOAD_STRATEGY

##### Enumeration Members

###### lazy

lazy: "lazy"

collect all keys and the load as whole at once in an interval

###### quick

quick: "quick"

Immediately get the data by firing load data.

###### skip

skip: "skip"

Doesn't call loadData even if data is not present in cache.

### Enumeration CACHE_PERSIST_STRATEGY

##### Enumeration Members

###### forked

forked: "forked"

**Deprecated**

If you want, simply dont await

###### lazy

lazy: "lazy"

###### quick

quick: "quick"

###### skip

skip: "skip"

### Enumeration ChannelType

##### Enumeration Members

###### BOTH

BOTH: "BOTH"

###### BROWSER

BROWSER: "BROWSER"

###### DEVICE

DEVICE: "DEVICE"

###### LEGACY

LEGACY: "LEGACY"

###### MINIIDOC

MINIIDOC: "MINIIDOC"

###### SERVER

SERVER: "SERVER"

###### WORKSPACE

WORKSPACE: "WORKSPACE"

### Enumeration ChannelTypeNew

##### Enumeration Members

###### ALL

ALL: "ALL"

###### D2K_CLIENT

D2K_CLIENT: "D2K_CLIENT"

###### D2K_MSG

D2K_MSG: "D2K_MSG"

###### D2K_NCS

D2K_NCS: "D2K_NCS"

###### D2K_SERVER

D2K_SERVER: "D2K_SERVER"

###### E2K_MSG

E2K_MSG: "E2K_MSG"

###### K2D_MSG

K2D_MSG: "K2D_MSG"

###### K2K_MSG

K2K_MSG: "K2K_MSG"

###### K2K_SERVER

K2K_SERVER: "K2K_SERVER"

### Enumeration CLIENT_ADM_ACTION

##### Enumeration Members

###### CLEAR_PRECALCULATED_MENU

CLEAR_PRECALCULATED_MENU: "CLEAR_PRECALCULATED_MENU"

### Enumeration CLIENT_ADM_EVENT

##### Enumeration Members

###### ON_AFTER_KLOBOINIT

ON_AFTER_KLOBOINIT: "ON_AFTER_KLOBOINIT"

### Enumeration CONFIG_TYPE

##### Enumeration Members

###### APP_CONFIG

APP_CONFIG: "A"

###### ENTITY_CONFIG

ENTITY_CONFIG: "E"

###### ENTITY_SATUS_CONFIG

ENTITY_SATUS_CONFIG: "S"

###### ROLE_CONFIG

ROLE_CONFIG: "R"

###### VH_VALUE_CONFIG

VH_VALUE_CONFIG: "V"

###### VH_VALUE_CONFIG_LANG

VH_VALUE_CONFIG_LANG: "X"

### Enumeration CONSTR_TYPE

##### Enumeration Members

###### AUTH_EXEMPT

AUTH_EXEMPT: "AE"

###### CALCULATED

CALCULATED: "C"

###### HIDDEN

HIDDEN: "H"

###### PARENT

PARENT: "PA"

###### PRIMARY

PRIMARY: "P"

###### REGULAR

REGULAR: "R"

###### ROOT

ROOT: "RO"

###### TRANSIENT

TRANSIENT: "T"

###### TRANS_AGG

TRANS_AGG: "TA"

###### UNIQUE

UNIQUE: "U"

### Enumeration Defaults

##### Enumeration Members

###### DESC_SEPERATOR_BEG

DESC_SEPERATOR_BEG: "?"

###### METADATA_JSON_EXTENSION

METADATA_JSON_EXTENSION: "\_metadata"

###### OBJECT_TYPE

OBJECT_TYPE: -1

###### SEPERATOR

SEPERATOR: "@@"

### Enumeration DELTA_QUERY_MODES

##### Enumeration Members

###### ON_EXECUTE

ON_EXECUTE: "ON_EXECUTE"

###### ON_INITIAL_SYNC

ON_INITIAL_SYNC: "ON_INITIAL_SYNC"

###### ON_START

ON_START: "ON_START"

###### REOCCURING

REOCCURING: "REOCCURING"

### Enumeration DirtyState

##### Enumeration Members

###### DELETED

DELETED: -1

###### MODIFIED_IN_WRITESET

MODIFIED_IN_WRITESET: 3

###### NEW

NEW: 4

###### NOT_MODIFIED

NOT_MODIFIED: 0

###### NOT_MODIFIED_IN_WRITESET

NOT_MODIFIED_IN_WRITESET: 1

### Enumeration EndPointAction

Adm Enums

##### Enumeration Members

###### DEBOARD

DEBOARD: "DEBOARD"

###### TIMEOUT

TIMEOUT: "TIMEOUT"

###### UPGRADE

UPGRADE: "UPGRADE"

### Enumeration EndPointStatus

##### Enumeration Members

###### ACTIVE

ACTIVE: "ACTIVE"

###### BLACKLISTED

BLACKLISTED: "BLACKLISTED"

###### DEBOARDED

DEBOARDED: "DEBOARDED"

###### NEW

NEW: "NEW"

###### OTP

OTP: "OTP"

### Enumeration EndpointType

##### Enumeration Members

###### BP

BP: "BP"

owning Tenant EndPoint for the given BP ID

###### BP_USER

BP_USER: "BP_USER"

all the EndPoints registered for given employees. all employees are considered for the given BP ID.

###### ENDPOINT

ENDPOINT: "ENDPOINT"

Single EndPoint as specied by ID

###### USER

USER: "USER"

all the EndPoints registered with given employee ID

### Enumeration ENTITY_ACCESS_TYPES

##### Enumeration Members

###### DEPENDENT

DEPENDENT: "DEP"

###### ENTITY_PROPERTIES

ENTITY_PROPERTIES: "PROP"

### Enumeration ENTITY_OPR_TYPE

##### Enumeration Members

###### CREATE_ACCESS

CREATE_ACCESS: "CR_ACC"

###### DELETE_ACCESS

DELETE_ACCESS: "DL_ACC"

###### DOWNLOAD_ACCESS

DOWNLOAD_ACCESS: "DW_ACC"

###### READ_ACCESS

READ_ACCESS: "RD_ACC"

###### UPDATE_ACCESS

UPDATE_ACCESS: "UP_ACC"

### Enumeration ENTITY_OPR_TYPE_DES

##### Enumeration Members

###### CR_ACC

CR_ACC: "Can create"

###### DL_ACC

DL_ACC: "Can delete"

###### DW_ACC

DW_ACC: "Can download"

###### RD_ACC

RD_ACC: "Can read"

###### UP_ACC

UP_ACC: "Can update"

### Enumeration EntityMetadataType

**Export**

##### Enumeration Members

###### CONFIG

CONFIG: 5

###### FLAVOR

FLAVOR: 4

###### METADATA

METADATA: 2

###### RUNTIME

RUNTIME: 1

###### TRANSIENT

TRANSIENT: 0

###### VERSION

VERSION: 3

### Enumeration EntityPropMetadataType

**Export**

##### Enumeration Members

###### CALCULATED

CALCULATED: "C"

###### HIDDEN

HIDDEN: "H"

###### PRIMARY_KEY

PRIMARY_KEY: "P"

###### REGULAR

REGULAR: "R"

###### SYSTEM

SYSTEM: "S"

###### TRANSIENT

TRANSIENT: "T"

### Enumeration EPAppStatus

##### Enumeration Members

###### DEBOARDED

DEBOARDED: "DEBOARDED"

###### DEPRICATED

DEPRICATED: "DEPRICATED"

###### INSTALLED

INSTALLED: "INSTALLED"

###### NEW

NEW: "NEW"

###### UNINSTALLED

UNINSTALLED: "UNINSTALLED"

### Enumeration ErrorType

##### Enumeration Members

###### ERROR

ERROR: "E"

###### INFO

INFO: "I"

###### RESTRICTED

RESTRICTED: "R"

###### SUCCESS

SUCCESS: "S"

###### WARNING

WARNING: "W"

### Enumeration EventType

##### Enumeration Members

###### AFTER_AI_QUERY

AFTER_AI_QUERY: "AFTER_AI_QUERY"

###### AFTER_MAPPING

AFTER_MAPPING: "AFTER_MAPPING"

###### AFTER_QUERY

AFTER_QUERY: "AFTER_QUERY"

###### BEFORE_ACTION

BEFORE_ACTION: "BEFORE_ACTION"

###### BEFORE_AI_QUERY

BEFORE_AI_QUERY: "BEFORE_AI_QUERY"

###### BEFORE_MAPPING

BEFORE_MAPPING: "BEFORE_MAPPING"

###### BEFORE_QUERY

BEFORE_QUERY: "BEFORE_QUERY"

###### ENDPOINT_RESOLVER

ENDPOINT_RESOLVER: "ENDPOINT_RESOLVER"

###### MORPH_MSG

MORPH_MSG: "MORPH_MSG"

###### ON_ACK

ON_ACK: "ON_ACK"

###### ON_AI_CREATE

ON_AI_CREATE: "ON_AI_CREATE"

###### ON_AI_UPDATE

ON_AI_UPDATE: "ON_AI_UPDATE"

###### ON_CREATE

ON_CREATE: "ON_CREATE"

###### ON_DELETE

ON_DELETE: "ON_DELETE"

###### ON_ERROR

ON_ERROR: "ON_ERROR"

###### ON_NOTIFICATION

ON_NOTIFICATION: "ON_NOTIFICATION"

###### ON_SUCCESS

ON_SUCCESS: "ON_SUCCESS"

###### ON_UPDATE

ON_UPDATE: "ON_UPDATE"

### Enumeration FW_CLIENT_ACTION

##### Enumeration Members

###### RESYNC_PERMISSIONS

RESYNC_PERMISSIONS: "RESYNC_PERMISSIONS"

### Enumeration GitBuildFolders

##### Enumeration Members

###### BUILD

BUILD: "build"

###### DIST

DIST: "dist"

###### ENTITY_GEN

ENTITY_GEN: "entity_gen"

###### GEN

GEN: "gen"

###### METADATA

METADATA: "metadata"

###### NODE_MODULES

NODE_MODULES: "node_modules"

###### OUT

OUT: "out"

###### QUERY_GEN

QUERY_GEN: "query_gen"

### Enumeration GitDomain

##### Enumeration Members

###### BITBUCKET

BITBUCKET: "bitbucket.org"

###### GITHUB

GITHUB: "github.com"

###### GITLAB

GITLAB: "gitlab.com"

### Enumeration GitErrorMessages

##### Enumeration Members

###### AUTHENTICATION_FAILED

AUTHENTICATION_FAILED: "Authentication failed - check SSH key access"

###### BRANCH_NOT_FOUND

BRANCH_NOT_FOUND: "Branch does not exist in repository"

###### HOST_KEY_VERIFICATION_FAILED

HOST_KEY_VERIFICATION_FAILED: "Host key verification failed - check known_hosts setup"

###### PERMISSION_DENIED

PERMISSION_DENIED: "SSH key rejected - verify your public key access"

###### REPOSITORY_NOT_FOUND

REPOSITORY_NOT_FOUND: "Repository not found or not accessible"

###### VALIDATION_FAILED

VALIDATION_FAILED: "Repository validation failed"

### Enumeration GitFileExtensions

##### Enumeration Members

###### BUNDLE_JS

BUNDLE_JS: ".bundle.js"

###### CSS

CSS: ".css"

###### DECLARATION_TS

DECLARATION_TS: ".d.ts"

###### HTML

HTML: ".html"

###### JAVASCRIPT

JAVASCRIPT: ".js"

###### JSON

JSON: ".json"

###### MARKDOWN

MARKDOWN: ".md"

###### MINIFIED_JS

MINIFIED_JS: ".min.js"

###### SOURCE_MAP

SOURCE_MAP: ".map"

###### SQL

SQL: ".sql"

###### TEXT

TEXT: ".txt"

###### TYPESCRIPT

TYPESCRIPT: ".ts"

###### XML

XML: ".xml"

###### YAML

YAML: ".yaml"

###### YML

YML: ".yml"

### Enumeration GitProvider

##### Enumeration Members

###### BITBUCKET

BITBUCKET: "bitbucket"

###### GITHUB

GITHUB: "github"

###### GITLAB

GITLAB: "gitlab"

###### OTHER

OTHER: "other"

### Enumeration GitSshPrefix

##### Enumeration Members

###### BITBUCKET

BITBUCKET: "git@bitbucket.org:"

###### GITHUB

GITHUB: "git@github.com:"

###### GITLAB

GITLAB: "git@gitlab.com:"

### Enumeration GitUrlProtocol

##### Enumeration Members

###### HTTPS

HTTPS: "https"

###### SSH

SSH: "ssh"

### Enumeration GitValidationMethod

##### Enumeration Members

###### LS_REMOTE

LS_REMOTE: "ls-remote"

###### SHALLOW_CLONE

SHALLOW_CLONE: "shallow-clone"

### Enumeration GroupType

##### Enumeration Members

###### Group

Group: "group"

###### Individual

Individual: "individual"

### Enumeration HYBRID_INFO_SOURCE

##### Enumeration Members

###### AUTO

AUTO: "AUTO"

###### MAN

MAN: "MAN"

### Enumeration IDSeriesType

Flags required isMiddleware : true or false tells that the call is from middleware or not;

##### Enumeration Members

###### AUTO_NUMBER

AUTO_NUMBER: "AUTO_NUMBER"

###### DATE

DATE: "DATE"

###### GLOBAL

GLOBAL: "GLOBAL"

###### GUID

GUID: "GUID"

###### LEGACY

LEGACY: "LEGACY"

###### MAX_IN_RELATION

MAX_IN_RELATION: "MAX_IN_RELATION"

###### NEW

NEW: "NEW"

###### NONE

NONE: "NONE"

###### TIMESTAMP

TIMESTAMP: "TIMESTAMP"

### Enumeration InstallationType

##### Enumeration Members

###### default

default: "default"

###### onDemand

onDemand: "onDemand"

###### regular

regular: "regular"

### Enumeration INVOCATION_POINTS

##### Enumeration Members

###### CONFIG

CONFIG: "CONFIG"

###### ENV

ENV: "ENV"

###### FILTER_SORT

FILTER_SORT: "FILTER_SORT"

###### NONE

NONE: "NONE"

###### STATUS_CONFIG

STATUS_CONFIG: "STATUS_CONFIG"

###### VH

VH: "VH"

### Enumeration JoinTypes

##### Enumeration Members

###### FULL_JOIN

FULL_JOIN: "fullouter"

###### INNER_JOIN

INNER_JOIN: "InnerJoin"

###### LEFT_JOIN

LEFT_JOIN: "left"

###### RIGHT_JOIN

RIGHT_JOIN: "right"

### Enumeration LANDSCAPE_CACHE_MASTER_CONFIG

##### Enumeration Members

###### INDIVIDUAL

INDIVIDUAL: "INDIVIDUAL"

###### POOLED

POOLED: "POOLED"

### Enumeration LandScapeUIType

##### Enumeration Members

###### KLOTOUCH

KLOTOUCH: "kloTouch"

###### REACT

REACT: "REACT"

### Enumeration LocalStorageFields

Enum for LocalStorageFields

##### Enumeration Members

###### ACTIVE_USER

ACTIVE_USER: "ACTIVE_USER"

###### ADM_LOGGER

ADM_LOGGER: "admLogger"

###### AI_FEATURES

AI_FEATURES: "ai_features"

###### APPS

APPS: "APPS"

###### APP_INSTALLED_DATE

APP_INSTALLED_DATE: "IN_DT"

###### AZUREAD_ACCOUNT

AZUREAD_ACCOUNT: "aadacc"

###### AZUREAD_CREDENTIAL

AZUREAD_CREDENTIAL: "aadcred"

###### AZUREAD_SIGNIN_DETAILS

AZUREAD_SIGNIN_DETAILS: "AZUREAD_SIGNIN_DETAILS"

###### AZUREAD_TOKEN_DETAILS

AZUREAD_TOKEN_DETAILS: "azureadTokenDetails"

###### CLIENT_IDLE_SESSION_TIMEOUT

CLIENT_IDLE_SESSION_TIMEOUT: "CLIENT_IDLE_SESSION_TIMEOUT"

###### CLIENT_REG_LOG

CLIENT_REG_LOG: "CLIENT_REG_LOG"

###### DEBOARD_LOG

DEBOARD_LOG: "DEBOARD_LOG"

###### DEFAULT_INFO

DEFAULT_INFO: "Default_Info"

###### DEFAULT_RESOURCE_VER

DEFAULT_RESOURCE_VER: "defaultResourceVer"

###### DEVICE_ID

DEVICE_ID: "DEVICE_ID"

###### DEVICE_INFO_SEND

DEVICE_INFO_SEND: "DEVICE_INFO_SEND"

###### ENDPOINT_LIST

ENDPOINT_LIST: "ENDPOINT_LIST"

###### END_POINT_ID

END_POINT_ID: "endPointId"

###### FCM_BROWSER_CONFIG

FCM_BROWSER_CONFIG: "fcmBrowserConfig"

###### FILES_DOWNLOADED

FILES_DOWNLOADED: "FILES_DOWNLOADED"

###### FILES_INPROCESS

FILES_INPROCESS: "FILES_INPROCESS"

###### FINGERPRINTENABLED

FINGERPRINTENABLED: "FINGERPRINTENABLED"

###### GOOGLE_CREDENTIAL

GOOGLE_CREDENTIAL: "gcred"

###### GOOGLE_SIGNIN_DETAILS

GOOGLE_SIGNIN_DETAILS: "GOOGLE_SIGNIN_DETAILS"

###### GOOGLE_TOKEN_DETAILS

GOOGLE_TOKEN_DETAILS: "googleTokenDetails"

###### IDP_FOR_NEST

IDP_FOR_NEST: "IDP_FOR_NEST"

###### IMMEDIATE_NOTIFICATION

IMMEDIATE_NOTIFICATION: "immediate_notification"

###### IMPERSONATE_KEYCLOAK_OFFLINE_TOKEN

IMPERSONATE_KEYCLOAK_OFFLINE_TOKEN: "ImpKeyOffT"

###### IS_AZURE_AD

IS_AZURE_AD: "IS_AZURE_AD"

###### IS_BLACKLISTED

IS_BLACKLISTED: "IS_BLACKLISTED"

###### IS_FILES_UPDATED

IS_FILES_UPDATED: "IS_FILES_UPDATED"

###### IS_LOG_ENABLED_KLO_MOBILE_REG

IS_LOG_ENABLED_KLO_MOBILE_REG: "IS_LOG_ENABLED_KLO_MOBILE_REG"

###### KEYCLOAK_OFFLINE_AUTH_TOKEN

KEYCLOAK_OFFLINE_AUTH_TOKEN: "OffAuKey"

###### KEYCLOAK_OFFLINE_REFRESH_TOKEN

KEYCLOAK_OFFLINE_REFRESH_TOKEN: "RefKey"

###### LANDSCAPE

LANDSCAPE: "landscape"

###### LAST_LOGGED_IN_USER

LAST_LOGGED_IN_USER: "LAST_LOGGED_IN_USER"

###### LAST_MSG_ID

LAST_MSG_ID: "last_msg_id"

###### LATEST_BOL_VERSION

LATEST_BOL_VERSION: "LatestBolVer"

###### LOGIN_FEATURES

LOGIN_FEATURES: "login_features"

###### LOGIN_PASSWORD

LOGIN_PASSWORD: "password"

###### LOGIN_PASSWORD_HASH

LOGIN_PASSWORD_HASH: "LPHash"

###### LOG_CONFIG

LOG_CONFIG: "logConfig"

###### MAP_CACHE

MAP_CACHE: "klotouch_config_map"

###### OFFLINE_LOGIN_TIME

OFFLINE_LOGIN_TIME: "offline_login_time"

###### PENDING_DEBOARDS

PENDING_DEBOARDS: "PENDING_DEBOARDS"

###### PRECALCULATEDMENU

PRECALCULATEDMENU: "precalculatedMenu"

###### PREVIOUS_SCREEN_DATA

PREVIOUS_SCREEN_DATA: "previousScreenData"

###### PRIMARY_USER

PRIMARY_USER: "PRIMARY_USER"

###### REALM

REALM: "realm"

###### REGISTERED_TABLE_COUNT

REGISTERED_TABLE_COUNT: "REGISTERED_TABLE_COUNT"

###### REGISTRATION_PROGRESS_LOG_INTERVAL

REGISTRATION_PROGRESS_LOG_INTERVAL: "REGISTRATION_PROGRESS_LOG_INTERVAL"

###### REGISTRATION_PROGRESS_SHOW_DOWNLOAD_LOG

REGISTRATION_PROGRESS_SHOW_DOWNLOAD_LOG: "REGISTRATION_PROGRESS_SHOW_DOWNLOAD_LOG"

###### REQUIRE_CONFIG

REQUIRE_CONFIG: "require_config"

###### RESOLVED_USER_INFO

RESOLVED_USER_INFO: "RESOLVED_USER_INFO"

###### ROT_ASSIGNED

ROT_ASSIGNED: "ROT_ASSIGNED"

###### ROT_WITH_LIFECYCLE

ROT_WITH_LIFECYCLE: "rotWithLifeCycle"

###### ROT_WITH_LIFECYCLE_CALCULATED

ROT_WITH_LIFECYCLE_CALCULATED: "rotWithLifeCycleCalculated"

###### SOCIAL_LOGIN_INFO

SOCIAL_LOGIN_INFO: "SOCIAL_LOGIN_INFO"

###### STOREDUSERINFO

STOREDUSERINFO: "StoredUserInfo"

###### UPGRADE_LOG

UPGRADE_LOG: "UPGRADE_LOG"

###### USER_LIST

USER_LIST: "USER_LIST"

### Enumeration LOGIN_KEY_TYPE

Used for differenciating login id and email id in register call. Used in DeviceResources - server side, Sent from Client Side.

##### Enumeration Members

###### EMAIL_ID

EMAIL_ID: "EMAIL_ID"

###### LOGIN_ID

LOGIN_ID: "LOGIN_ID"

### Enumeration MERGE_MODES

##### Enumeration Members

###### DELTA

DELTA: "DELTA"

###### EXECUTE

EXECUTE: "EXECUTE"

###### EXPANDALL

EXPANDALL: "EXPANDALL"

###### PAGEFAULT

PAGEFAULT: "PAGEFAULT"

###### REFRESH

REFRESH: "REFRESH"

### Enumeration MiddlewareErrorType

Middleware-specific SQL error types for retry logic Used to identify transient errors that can be retried before moving to error queue

##### Enumeration Members

###### DEADLOCK

DEADLOCK: "Deadlock found"

###### DUPLICATE

DUPLICATE: "Duplicate entry"

###### LOCK_TIMEOUT

LOCK_TIMEOUT: "Lock wait timeout exceeded"

### Enumeration ModuleType

##### Enumeration Members

###### ADM

ADM: "ADM"

###### AI

AI: "AI"

###### APP

APP: "APP"

###### BOL

BOL: "BOL"

###### META

META: "META"

###### MW

MW: "MW"

###### UI

UI: "UI"

### Enumeration MW_Q_Priority

##### Enumeration Members

###### CUSTOM

CUSTOM: 20

###### NO_SEQUENCE

NO_SEQUENCE: 999

###### QNAME

QNAME: 10

### Enumeration NetworkModes

**Export**

##### Enumeration Members

###### KLO_SERVER_ONLINE

KLO_SERVER_ONLINE: "KLO_SERVER_ONLINE"

###### ODATA

ODATA: "ODATA"

###### OFFLINE

OFFLINE: "OFFLINE"

###### ONLINE

ONLINE: "ONLINE"

###### PREFERRED_OFFLINE

PREFERRED_OFFLINE: "PREFERRED"

###### PREFERRED_ONLINE

PREFERRED_ONLINE: "PREFERRED_ONLINE"

###### SAP_ONLINE

SAP_ONLINE: "SAP_ONLINE"

###### SAP_PREFERRED_ONLINE

SAP_PREFERRED_ONLINE: "SAP_PREFERRED_ONLINE"

### Enumeration NotificationType

##### Enumeration Members

###### APP

APP: "APP"

###### BOTH

BOTH: "BOTH"

###### EMAIL

EMAIL: "EMAIL"

###### SMS

SMS: "SMS"

### Enumeration ObjectSource

##### Enumeration Members

###### APP_SERVICE

APP_SERVICE: "APP_SERVICE"

###### JAVA

JAVA: "JAVA"

###### MIDDLEWARE

MIDDLEWARE: "MW"

###### ODATA

ODATA: "ODATA"

###### OFFLINE_BOL

OFFLINE_BOL: "OFFLINE_BOL"

###### REGISTRATION

REGISTRATION: "REGISTRATION"

###### RULES

RULES: "RULES"

###### SCHEDULER

SCHEDULER: "SCHEDULER"

###### UI

UI: "UI"

### Enumeration OtpAction

##### Enumeration Members

###### NONE

NONE: "NONE"

###### OTP

OTP: "OTP"

###### TWO_FACTOR_AUTH

TWO_FACTOR_AUTH: "TWO_FACTOR_AUTH"

###### TWO_OTP

TWO_OTP: "TWO_OTP"

### Enumeration OTPConfig

##### Enumeration Members

###### NONE

NONE: "NONE"

###### OTP

OTP: "OTP"

###### TWO_FACTOR_AUTH

TWO_FACTOR_AUTH: "TWO_FACTOR_AUTH"

###### TWO_OTP

TWO_OTP: "TWO_OTP"

### Enumeration OTPPurpose

##### Enumeration Members

###### DEVICEREG

DEVICEREG: "DEVICEREG"

###### FORG_PASS

FORG_PASS: "FORG_PASS"

###### USERREG

USERREG: "USERREG"

### Enumeration OTPStatus

##### Enumeration Members

###### ACTIVE

ACTIVE: "ACTIVE "

###### EXPIRED

EXPIRED: "EXPIRED"

###### INACTIVE

INACTIVE: "INACTIVE"

###### INVALID

INVALID: "INVALID"

###### USED

USED: "USED"

### Enumeration PERMISSION_TYPE

##### Enumeration Members

###### ALL

ALL: "ALL"

###### CRUD

CRUD: "CRUD"

###### CUSTOM

CUSTOM: "CUSTOM"

### Enumeration PermRecalcStatus

##### Enumeration Members

###### ALREADY_IN_PROGRESS

ALREADY_IN_PROGRESS: "ALREADY_IN_PROGRESS"

###### ALREADY_IN_QUEUE

ALREADY_IN_QUEUE: "ALREADY_IN_QUEUE"

###### CANCELLED

CANCELLED: "CANCELLED"

###### CANCEL_PENDING

CANCEL_PENDING: "CANCEL_PENDING"

###### COMPLETED

COMPLETED: "COMPLETED"

###### FAILED

FAILED: "FAILED"

###### IN_PROGRESS

IN_PROGRESS: "IN_PROGRESS"

###### IN_QUEUE

IN_QUEUE: "IN_QUEUE"

### Enumeration ProcessStatus

##### Enumeration Members

###### COMPLETED

COMPLETED: "COMPLETED"

###### ERROR

ERROR: "ERROR"

###### FINALISING

FINALISING: "FINALISING"

###### INITIALISING

INITIALISING: "INITIALISING"

###### INPROCESS

INPROCESS: "INPROCESS"

###### INQUEUE

INQUEUE: "INQUEUE"

###### STARTED

STARTED: "STARTED"

### Enumeration QueryOrderType

##### Enumeration Members

###### ASCENDING

ASCENDING: "ASC"

###### DECENDING

DECENDING: "DESC"

### Enumeration QueryType

##### Enumeration Members

###### ADVANCED

ADVANCED: "A"

###### ADVANCED_AGGREGATE

ADVANCED_AGGREGATE: "N"

###### AGGREGATE

AGGREGATE: "G"

###### DEFAULT_BO

DEFAULT_BO: "B"

###### DEFAULT_ENTITY

DEFAULT_ENTITY: "E"

###### DYNAMIC

DYNAMIC: "Z"

###### LEGACY_DYNAMIC

LEGACY_DYNAMIC: "D"

###### METADATA_DEP

METADATA_DEP: "W"

###### METADATA_READ

METADATA_READ: "M"

###### NONE

NONE: ""

###### RUNTIME

RUNTIME: "R"

### Enumeration RELPROP_MAPTYPE

##### Enumeration Members

###### BOTH

BOTH: "BOTH"

###### MAPP

MAPP: "MAPP"

###### QURY

QURY: "QURY"

### Enumeration RoleType

##### Enumeration Members

###### account

account: "ACC"

###### app

app: "APP"

###### developer

developer: "DEV"

### Enumeration SchedulerLogStatus

##### Enumeration Members

###### COMPLETED

COMPLETED: "COMPLETED"

###### FAILED

FAILED: "FAILED"

###### RUNNING

RUNNING: "RUNNING"

### Enumeration SqlOperations

##### Enumeration Members

###### DELETE

DELETE: -1

###### INSERT

INSERT: 4

###### SELECT

SELECT: 0

###### UPDATE

UPDATE: 3

### Enumeration StackType

##### Enumeration Members

###### EXIT

EXIT: "E"

###### QUERY

QUERY: "Q"

### Enumeration STANDARD_FW_PERMISSIONS

for access_odata_service permission, the permission should be created in lower case

##### Enumeration Members

###### ACCESS_ODATA_SERVICE

ACCESS_ODATA_SERVICE: "ACCESS_ODATA_SERVICE"

###### CAN_RESTART_BOLNODES

CAN_RESTART_BOLNODES: "CAN_RESTART_BOLNODES"

###### FLV_MASTER_PERMISSION

FLV_MASTER_PERMISSION: "flv_master_perm"

###### MANAGE_CONFIG

MANAGE_CONFIG: "MANAGE_CONFIG"

### Enumeration STANDARD_LANDSCAPE_TYPE

##### Enumeration Members

###### DEV

DEV: "DEV"

###### PROD

PROD: "PROD"

###### QA

QA: "QA"

### Enumeration StatusType

##### Enumeration Members

###### MULTIVALUED

MULTIVALUED: 2

###### NONE

NONE: 0

###### SINGLEVALUED

SINGLEVALUED: 1

### Enumeration SystemAction

##### Enumeration Members

###### ALIVE

ALIVE: "ALIVE"

###### CHANGE_IN_NODE_VIEW

CHANGE_IN_NODE_VIEW: "CHANGE_IN_NODE_VIEW"

###### CHANGE_IN_WILDFLY_VIEW

CHANGE_IN_WILDFLY_VIEW: "CHANGE_IN_WILDFLY_VIEW"

###### START_ELECTION

START_ELECTION: "START_ELECTION"

### Enumeration SystemRequest

##### Enumeration Members

###### ALIVE

ALIVE: "ALIVE"

###### NODE_BUSY

NODE_BUSY: "NODE_BUSY"

###### NODE_KILL

NODE_KILL: "NODE_KILL"

###### NODE_REGISTER_NAME

NODE_REGISTER_NAME: "NODE_REGISTER_NAME"

###### NODE_SUSPEND

NODE_SUSPEND: "NODE_SUSPEND"

###### NODE_UNREGISTER_NAME

NODE_UNREGISTER_NAME: "NODE_UNREGISTER_NAME"

### Enumeration TransactionState

##### Enumeration Members

###### COMMITED

COMMITED: "COMMITED"

###### NEW

NEW: "NEW"

###### ROLLED_BACK

ROLLED_BACK: "ROLLED_BACK"

###### STARTED

STARTED: "STARTED"

### Enumeration TransactionType

##### Enumeration Members

###### SAVE

SAVE: "SAVE"

###### VALIDATE

VALIDATE: "VALIDATE"

### Enumeration UNIQUE_ERROR_TYPE

##### Enumeration Members

###### DB_DATA_NOT_UNIQUE

DB_DATA_NOT_UNIQUE: "DB data not unique"

###### DIRTY_OBJ_NOT_UNIQUE

DIRTY_OBJ_NOT_UNIQUE: "Dirty object not unique"

###### PERSIST_NOT_UNIQUE

PERSIST_NOT_UNIQUE: "Persist not unique"

### Enumeration UpgradeType

##### Enumeration Members

###### Immediate

Immediate: "immediate"

###### Postpondable

Postpondable: "postpondable"

### Enumeration USER_PROCESS_STAGE

##### Enumeration Members

###### APP_INSTALL

APP_INSTALL: "APP_INSTALL"

###### FETCH_APPLIST

FETCH_APPLIST: "FETCH_APPLIST"

###### LOGIN

LOGIN: "LOGIN"

###### NO_PENDING_ACTIONS

NO_PENDING_ACTIONS: "NO_PENDING_ACTIONS"

### Enumeration UserAction

##### Enumeration Members

###### APPROVAL

APPROVAL: "APPROVAL"

###### AUTOMATIC

AUTOMATIC: "AUTOMATIC"

### Enumeration UserStatus

##### Enumeration Members

###### ACTIVE

ACTIVE: "ACTIVE"

###### APPROVAL_REQUIRED

APPROVAL_REQUIRED: "APPROVAL_REQUIRED"

###### APPROVED

APPROVED: "APPROVED"

###### INACTIVE

INACTIVE: "INACTIVE"

###### NEW

NEW: "NEW"

### Enumeration VHLifeCycleModes

##### Enumeration Members

###### DELTA_QUERY

DELTA_QUERY: "DELTA_QUERY"

###### SUBSCRIPTION

SUBSCRIPTION: "SUBSCRIPTION"

### Enumeration VHParentType

##### Enumeration Members

###### ENTITY

ENTITY: 1

###### INDEPENDENT

INDEPENDENT: 3

###### QUERY

QUERY: 2

### Enumeration VhType

##### Enumeration Members

###### AUTOSUGGESTION

AUTOSUGGESTION: "AutoComplete"

###### COMBO

COMBO: "ComboBox"

###### F4

F4: "F4"

###### NONE

NONE: "None"

###### POPUP

POPUP: "Popup"

### Enumeration VHType

##### Enumeration Members

###### CUSTOM

CUSTOM: "CUSTOM"

###### QUERY

QUERY: "QUERY"

###### SAVED_QUERY

SAVED_QUERY: "SAVED_QUERY"

###### SYS_FIELDS

SYS_FIELDS: "SYS_FIELDS"

###### VH_CONFIG

VH_CONFIG: "VH_CONFIG"

###### VH_CONFIG_LANG

VH_CONFIG_LANG: "CONFIG_LANG"

###### VH_TRANSACTION

VH_TRANSACTION: "VH_TRANSACTION"

###### VH_TRANSACTION_LANG

VH_TRANSACTION_LANG: "VH_TRANSACTION_LANG"

### Enumeration wf_error_class

Classification of a workflow failure, used to decide retry eligibility. known -\> deterministic/expected error (validation, business rule, missing actor). Never retried. unknown -\> unclassified system error. Eligible for retry on non-interactive paths.

##### Enumeration Members

###### known

known: "known"

###### unknown

unknown: "unknown"

### Enumeration wf_retry_outcome

Outcome of a single retry attempt, stored in mwfa_retry.

##### Enumeration Members

###### failure

failure: "failure"

###### success

success: "success"

### Enumeration wf_task_event

##### Enumeration Members

###### Task_Fail

Task_Fail: "Task_Fail"

###### Task_Success

Task_Success: "Task_Success"

###### Task_onDeadline

Task_onDeadline: "Task_onDeadline"

###### Task_onEnd

Task_onEnd: "Task_onEnd"

###### Task_onEscalation

Task_onEscalation: "Task_onEscalation"

###### Task_onProcessing

Task_onProcessing: "Task_onProcessing"

###### Task_onReminder

Task_onReminder: "Task_onReminder"

###### Task_onStart

Task_onStart: "Task_onStart"

###### onAction

onAction: "onAction"

### Enumeration wfa_status

##### Enumeration Members

###### cancelled

cancelled: "cancelled"

###### end

end: "end"

###### expired

expired: "expired"

###### failed

failed: "failed"

###### inprogress

inprogress: "inprogress"

###### suspended

suspended: "suspended"

### Enumeration wfShape

##### Enumeration Members

###### automatic_action

automatic_action: "automatic_action"

###### condition

condition: "condition"

###### end

end: "end"

###### join

join: "join"

###### reminder

reminder: "reminder"

###### start

start: "start"

###### timer

timer: "timer"

###### user_action

user_action: "user_action"

### Enumeration WhereConnectors

##### Enumeration Members

###### AND

AND: "AND"

###### NOT

NOT: "NOT"

###### OR

OR: "OR"

## Type Aliases

### Type alias expandAll

expandAll: string

**Description**

ExpandAll is used to expand the relation of the query result. Consider an entity A with a relation to another entity B as rel_b. When the rel_b is accessed the relation data from entity B will be loaded on demand. This will be expensive if the relation of many A objects are accessed. This to load all the relation data from entity B in one shot, expandAll can be used. ExpandAll can be used to load multiple relations as well as multiple levels of relations. The format of expandAll is as follows:

1.  To load a single relation: "rel_b"
2.  To load multiple relations: "rel_b,rel_c" (relationid separated by comma)
3.  To load multiple levels of relations: "rel_b/rel_b_1/rel_b_1_1,rel_c,rel_d/rel_d_1" (relationid separated by comma and levels separated by /)

Note:

1.  The relation names are case sensitive.
2.  When loading multi level relations, the whole relation path will be loaded, rel_b/rel_b_1/rel_b_1_1 and rel_b,rel_b/rel_b_1,rel_b/rel_b_1/rel_b_1_1 does the same.

**Example**

    Consider an entity d_demo_order. We are working with the query for d_demo_order entity.
    d_demo_order has a relation order_items to d_demo_item.
    d_demo_order has a relation customer to d_demo_customer.
    d_demo_item has a relation item_brand to d_demo_brand.

    so the tree looks like this:

     d_demo_order
        ↳ d_demo_item (order_items)
           ↳ d_demo_brand (item_brand)
       ↳ d_demo_customer (customer)

    To load,
    1. only the relation order_item. expandAll = "order_items"
    2. the relation order_item and customer. expandAll = "order_items,customer"
    3. the relation order_item and item_brand of the items and customer. expandAll = "order_items/item_brand,customer"

### Type alias EXTENDED_PARAMS_FOR_NOTIF

EXTENDED_PARAMS_FOR_NOTIF: PARAMS_FOR_NOTIF & {  
    createdTime?: number;  
    key?: string;  
    notif_id?: string;  
    source?: string;  
    userId?: string;  
}

**Type declaration**

- **createdTime?: number**

- **key?: string**

- **notif_id?: string**

- **source?: string**

- **userId?: string**

### Type alias MappingRules

MappingRules: string\[\]

mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. Simply put, you have entityJson / KloEntity Object with Property description, and you want to copy it to a property called info in the newly created entity, you can provide mapping rule "info:description", and when creating, the description from source will be copied as info to newly created entity object. mappingRule formats

1.  "targetProperty:sourceProperty" - copying sourceProperty to target property,
2.  "targetProperty:\<\>" - avoid copying value for the property even if it is present in the source object, and picks default value from entity property if provided,
3.  "targetProperty:\<1234\>" - ignore the property from source and use 1234 as the value for targetProperty,
4.  "targetRelation:sourceRelation" - all the entity object in sourceRelation will be copied into targetRelation,
5.  "targetRelation/targRelProp:sourceRelation/srcRelProp" - when copying sourceRelation to targetRelation, srcRelProp will be copied to targRelProp in targetRelation entities.
6.  "targetRelation/targRelProp:\<\>" - similarly property skipping or default value can be used in all relation hierarchy.
7.  "targetRelation/targRelProp:sourceProperty" - relation entity properties can be filled from sourceProperty (higher level).

Does not support:

1.  "targetRelation:\<\>" - relation should not be explicitly skipped. If you don't provide mapping rule for relation, the relation will be ignored.
2.  "targetProperty:sourceRelation/sourceProperty" - target property cannot be copied from sourceRelation entities (lower level).
3.  "targetRelation:sourceRelation_1","targetRelation:sourceRelation_2" - multiple source relations cannot be mapped to same targetRelations.

Note:

1.  If relations will be copied only if deepClone is true, irrespective of whether mappingRule is provided for relation or not.
2.  All entity property will be checked for value in source object if not explicitly skipped.

### Type alias PARAMS_FOR_NOTIF

PARAMS_FOR_NOTIF: {  
    F?: string;  
    QP?: {};  
    S?: string;  
    SS?: string;  
    tagID?: string;  
    url?: string;  
}

**Type declaration**

- **F?: string**

- **QP?: {}**

- **S?: string**

- **SS?: string**

- **tagID?: string**

- **url?: string**

## Variables

### Variable ACCESS_KEY_VALUE_SEPERATOR

ACCESS_KEY_VALUE_SEPERATOR: "=" = "="

### Variable ACCESS_OWNED_BY

ACCESS_OWNED_BY: "\_o" = "\_o"

### Variable ACCESS_TOKEN_FIELD

ACCESS_TOKEN_FIELD: "\_t" = "\_t"

### Variable ACCESS_TOKEN_GUID

ACCESS_TOKEN_GUID: "\_g" = "\_g"

### Variable ACCESS_TOKEN_INDEX_ID

ACCESS_TOKEN_INDEX_ID: "\_access_token_index" = "\_access_token_index"

### Variable ACCESS_VALUES_SEPERATOR

ACCESS_VALUES_SEPERATOR: "##" = "##"

### Variable admFlavor

admFlavor: string = "adm"

### Variable att_table_name

att_table_name: "attachment" = "attachment"

### Variable CACHE_MASTER_ERR_MSG

CACHE_MASTER_ERR_MSG: "cacheMaster node can not be used as free node" = "cacheMaster node can not be used as free node"

### Variable CAN_READ_ALL_TOKEN

CAN_READ_ALL_TOKEN: "\*" = "\*"

### Variable cockpitFlavor

cockpitFlavor: string = "cockpit"

### Variable convertableContent

convertableContent: Set\<string\> = ...

### Variable fwFlavor

fwFlavor: "core_fw" = "core_fw"

### Variable KloRegex

KloRegex: {} = ...

**Type declaration**

- **EMAIL: RegExp**

- **MOBILE: RegExp**

### Variable MW_MASTER_NAME

MW_MASTER_NAME: "MW_MASTER" = "MW_MASTER"

### Variable no_version

no_version: "no_version" = "no_version"

### Variable o2oRelPostFix

o2oRelPostFix: "\_entityset" = "\_entityset"

### Variable PERMISSION_ENT_OPR_SEPERATOR

PERMISSION_ENT_OPR_SEPERATOR: "=" = "="

### Variable S_TENANT_ID

S_TENANT_ID: "s_tenant_id" = "s_tenant_id"

### Variable THUMBNAIL_EXT

THUMBNAIL_EXT: string = "\_thumb"

### Variable THUMBNAIL_NAME

THUMBNAIL_NAME: string = "thumbnail.jpeg"

### Variable transportFlavor

transportFlavor: string = "transport"

### Variable vhConfig_keyfields

vhConfig_keyfields: string\[\] = ...
