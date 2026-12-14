# Onesignal.DefaultApi

All URIs are relative to *https://api.onesignal.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cancelNotification**](DefaultApi.md#cancelNotification) | **DELETE** /notifications/{notification_id} | Stop a scheduled or currently outgoing notification
[**copyTemplateToApp**](DefaultApi.md#copyTemplateToApp) | **POST** /templates/{template_id}/copy_to_app | Copy template to another app
[**createAlias**](DefaultApi.md#createAlias) | **PATCH** /apps/{app_id}/users/by/{alias_label}/{alias_id}/identity | 
[**createAliasBySubscription**](DefaultApi.md#createAliasBySubscription) | **PATCH** /apps/{app_id}/subscriptions/{subscription_id}/user/identity | 
[**createApiKey**](DefaultApi.md#createApiKey) | **POST** /apps/{app_id}/auth/tokens | Create API key
[**createApp**](DefaultApi.md#createApp) | **POST** /apps | Create an app
[**createCustomEvents**](DefaultApi.md#createCustomEvents) | **POST** /apps/{app_id}/custom_events | Create custom events
[**createInAppMessage**](DefaultApi.md#createInAppMessage) | **POST** /apps/{app_id}/in_app_messages | Create in-app message
[**createJourney**](DefaultApi.md#createJourney) | **POST** /apps/{app_id}/journeys | Create journey
[**createNotification**](DefaultApi.md#createNotification) | **POST** /notifications | Create notification
[**createSegment**](DefaultApi.md#createSegment) | **POST** /apps/{app_id}/segments | Create Segment
[**createSubscription**](DefaultApi.md#createSubscription) | **POST** /apps/{app_id}/users/by/{alias_label}/{alias_id}/subscriptions | 
[**createTemplate**](DefaultApi.md#createTemplate) | **POST** /templates | Create template
[**createUser**](DefaultApi.md#createUser) | **POST** /apps/{app_id}/users | 
[**deleteAlias**](DefaultApi.md#deleteAlias) | **DELETE** /apps/{app_id}/users/by/{alias_label}/{alias_id}/identity/{alias_label_to_delete} | 
[**deleteApiKey**](DefaultApi.md#deleteApiKey) | **DELETE** /apps/{app_id}/auth/tokens/{token_id} | Delete API key
[**deleteInAppMessage**](DefaultApi.md#deleteInAppMessage) | **DELETE** /apps/{app_id}/in_app_messages/{in_app_message_id} | Delete in-app message
[**deleteJourney**](DefaultApi.md#deleteJourney) | **DELETE** /apps/{app_id}/journeys/{journey_id} | Delete journey
[**deleteSegment**](DefaultApi.md#deleteSegment) | **DELETE** /apps/{app_id}/segments/{segment_id} | Delete Segment
[**deleteSubscription**](DefaultApi.md#deleteSubscription) | **DELETE** /apps/{app_id}/subscriptions/{subscription_id} | 
[**deleteTemplate**](DefaultApi.md#deleteTemplate) | **DELETE** /templates/{template_id} | Delete template
[**deleteUser**](DefaultApi.md#deleteUser) | **DELETE** /apps/{app_id}/users/by/{alias_label}/{alias_id} | 
[**duplicateJourney**](DefaultApi.md#duplicateJourney) | **POST** /apps/{app_id}/journeys/{journey_id}/duplicate | Duplicate journey
[**estimateNotificationRecipients**](DefaultApi.md#estimateNotificationRecipients) | **POST** /notifications/count-unsaved | Estimate notification recipients
[**exportEvents**](DefaultApi.md#exportEvents) | **POST** /notifications/{notification_id}/export_events | Export CSV of Events
[**exportSubscriptions**](DefaultApi.md#exportSubscriptions) | **POST** /players/csv_export?app_id&#x3D;{app_id} | Export CSV of Subscriptions
[**getAliases**](DefaultApi.md#getAliases) | **GET** /apps/{app_id}/users/by/{alias_label}/{alias_id}/identity | 
[**getAliasesBySubscription**](DefaultApi.md#getAliasesBySubscription) | **GET** /apps/{app_id}/subscriptions/{subscription_id}/user/identity | 
[**getApp**](DefaultApi.md#getApp) | **GET** /apps/{app_id} | View an app
[**getApps**](DefaultApi.md#getApps) | **GET** /apps | View apps
[**getEmailProviderMetrics**](DefaultApi.md#getEmailProviderMetrics) | **GET** /apps/{app_id}/email_analytics/provider_metrics | Get email inbox provider metrics
[**getEmailProviderMetricsTimeseries**](DefaultApi.md#getEmailProviderMetricsTimeseries) | **GET** /apps/{app_id}/email_analytics/provider_metrics_timeseries | Get email inbox provider metrics over time
[**getEmailReputation**](DefaultApi.md#getEmailReputation) | **GET** /apps/{app_id}/email_analytics/delivery_metrics | Get email reputation statistics
[**getJourneySchema**](DefaultApi.md#getJourneySchema) | **GET** /journeys/schema | Get Journey schema
[**getNotification**](DefaultApi.md#getNotification) | **GET** /notifications/{notification_id} | View notification
[**getNotificationHistory**](DefaultApi.md#getNotificationHistory) | **POST** /notifications/{notification_id}/history | Notification History
[**getNotifications**](DefaultApi.md#getNotifications) | **GET** /notifications | View notifications
[**getOutcomes**](DefaultApi.md#getOutcomes) | **GET** /apps/{app_id}/outcomes | View Outcomes
[**getSegment**](DefaultApi.md#getSegment) | **GET** /apps/{app_id}/segments/{segment_id} | View Segment
[**getSegments**](DefaultApi.md#getSegments) | **GET** /apps/{app_id}/segments | Get Segments
[**getUser**](DefaultApi.md#getUser) | **GET** /apps/{app_id}/users/by/{alias_label}/{alias_id} | 
[**listAuditLogs**](DefaultApi.md#listAuditLogs) | **GET** /organizations/{organization_id}/audit_logs | List audit logs
[**pauseOrResumeInAppMessage**](DefaultApi.md#pauseOrResumeInAppMessage) | **PUT** /apps/{app_id}/in_app_messages/{in_app_message_id}/set_enabled | Pause or resume in-app message
[**rotateApiKey**](DefaultApi.md#rotateApiKey) | **POST** /apps/{app_id}/auth/tokens/{token_id}/rotate | Rotate API key
[**startLiveActivity**](DefaultApi.md#startLiveActivity) | **POST** /apps/{app_id}/activities/activity/{activity_type} | Start Live Activity
[**transferSubscription**](DefaultApi.md#transferSubscription) | **PATCH** /apps/{app_id}/subscriptions/{subscription_id}/owner | 
[**unsubscribeEmailWithToken**](DefaultApi.md#unsubscribeEmailWithToken) | **POST** /apps/{app_id}/notifications/{notification_id}/unsubscribe | Unsubscribe with token
[**updateApiKey**](DefaultApi.md#updateApiKey) | **PATCH** /apps/{app_id}/auth/tokens/{token_id} | Update API key
[**updateApp**](DefaultApi.md#updateApp) | **PUT** /apps/{app_id} | Update an app
[**updateInAppMessage**](DefaultApi.md#updateInAppMessage) | **PUT** /apps/{app_id}/in_app_messages/{in_app_message_id} | Update in-app message
[**updateJourney**](DefaultApi.md#updateJourney) | **PATCH** /apps/{app_id}/journeys/{journey_id} | Update journey
[**updateJourneyNode**](DefaultApi.md#updateJourneyNode) | **PATCH** /apps/{app_id}/journeys/{journey_id}/nodes/{node_id} | Update journey node
[**updateLiveActivity**](DefaultApi.md#updateLiveActivity) | **POST** /apps/{app_id}/live_activities/{activity_id}/notifications | Update a Live Activity via Push
[**updateSegment**](DefaultApi.md#updateSegment) | **PATCH** /apps/{app_id}/segments/{segment_id} | Update Segment
[**updateSubscription**](DefaultApi.md#updateSubscription) | **PATCH** /apps/{app_id}/subscriptions/{subscription_id} | 
[**updateSubscriptionByToken**](DefaultApi.md#updateSubscriptionByToken) | **PATCH** /apps/{app_id}/subscriptions_by_token/{token_type}/{token} | Update subscription by token
[**updateTemplate**](DefaultApi.md#updateTemplate) | **PATCH** /templates/{template_id} | Update template
[**updateUser**](DefaultApi.md#updateUser) | **PATCH** /apps/{app_id}/users/by/{alias_label}/{alias_id} | 
[**viewApiKeys**](DefaultApi.md#viewApiKeys) | **GET** /apps/{app_id}/auth/tokens | View API keys
[**viewInAppMessage**](DefaultApi.md#viewInAppMessage) | **GET** /apps/{app_id}/in_app_messages/{in_app_message_id} | View in-app message
[**viewInAppMessageStats**](DefaultApi.md#viewInAppMessageStats) | **GET** /apps/{app_id}/in_app_messages/{in_app_message_id}/stats | View in-app message stats
[**viewInAppMessages**](DefaultApi.md#viewInAppMessages) | **GET** /apps/{app_id}/in_app_messages | View in-app messages
[**viewJourney**](DefaultApi.md#viewJourney) | **GET** /apps/{app_id}/journeys/{journey_id} | View journey
[**viewJourneyStats**](DefaultApi.md#viewJourneyStats) | **GET** /apps/{app_id}/journeys/{journey_id}/stats | View journey stats
[**viewJourneys**](DefaultApi.md#viewJourneys) | **GET** /apps/{app_id}/journeys | View journeys
[**viewTemplate**](DefaultApi.md#viewTemplate) | **GET** /templates/{template_id} | View template
[**viewTemplates**](DefaultApi.md#viewTemplates) | **GET** /templates | View templates


## Common patterns

The per-endpoint examples below illustrate one specific call each. This section covers patterns that apply to most operations.

### Authentication

Every operation requires either a **REST API Key** (App-scoped, used by ~77% of endpoints) or an **Organization API Key** (used by the remaining ~23% — the app-management endpoints `getApps` / `createApp` / `getApp` / `updateApp` / `copyTemplateToApp`, plus the API-key administration endpoints `viewApiKeys` / `createApiKey` / `deleteApiKey` / `updateApiKey` / `rotateApiKey`). The two are not interchangeable. The "Authorization" row on each endpoint below lists the exact scheme.

### Idempotency

`POST /notifications` accepts a top-level `idempotency_key` (UUIDv4) that the server uses for request dedup within a **30-day window**. Pass a freshly-generated UUID per logical send so that network-level retries are safe. Never reuse a key across distinct sends — the server returns the original response instead of acting on the new payload. The hero `createNotification` example below demonstrates the call.

Prefer the bundled `createNotificationWithRetry` helper over wiring this up by hand: it generates the key when absent (a caller-provided key is respected), retries 429 / 503 / transport errors with the **same** key (honoring `Retry-After`, exponential backoff otherwise; `maxRetries` / `baseDelayMs` configurable via the options object), fails fast on other errors, and reports via `wasReplayed` whether the server answered from a previously completed request (`Idempotent-Replayed` response header). It is available as a `DefaultApi` method so the call mirrors `createNotification`:

```typescript
const result = await client.createNotificationWithRetry(notification);
console.log(result.response.id, result.wasReplayed);
```

### Error handling

When a request fails, the SDK rejects the returned Promise with an `Onesignal.ApiException`. Wrap each call in `try { ... } catch (e) { ... }` and narrow with `e instanceof Onesignal.ApiException`. The HTTP status code is `e.code` (number); the parsed error body is `e.body`. Most envelopes match `{ "errors": ["..."] }` (an array of strings) but a few endpoints return `{ "errors": [{"code": ..., "title": ..., "meta": {...}}] }` (an array of structured error objects — used by `POST /apps/{app_id}/users` 409 conflict, see `CreateUserConflictResponse`), `{ "errors": "..." }` (string), or `{ "success": false }` (no `errors` field at all). Robust error-handling code should tolerate all four shapes. The `e.errorMessages` getter does this for you, normalizing every shape to a flat `string[]` (empty when the body carries no `errors`). To branch on a specific error without hard-coding message strings, test membership against the generated [`OneSignalErrors`](https://github.com/OneSignal/node-onesignal/blob/main/errors.ts) catalog — e.g. `e.errorMessages.includes(Onesignal.OneSignalErrors.NO_TARGETING_SPECIFIED)`.

### Polymorphic 200 from POST /notifications

`CreateNotificationSuccessResponse` has two distinct shapes that share the same schema; branch on `id`:
- **Success** — `id` is a non-empty UUID. `errors`, if present, is an object keyed by recipient-identifier type (`invalid_player_ids`, `invalid_external_user_ids`, `invalid_aliases`, ...) listing recipients that were skipped (partial-success path).
- **No-send** — `id` is the empty string `""`. `errors` is a string array with the sentinel reason, typically `["All included players are not subscribed"]`.

The hero `createNotification` example below demonstrates the branch pattern explicitly.

### Targeting users by External ID

Set `include_aliases.external_id` to a list of External IDs and set `target_channel` to `push` / `email` / `sms`. The alias label must be the literal string `external_id` — camelCase variants such as `externalId` are silently ignored and yield zero recipients. **Do not confuse** this with the deprecated top-level `external_id` notification field — a separate correlation/idempotency field with its own 30-day dedup keyspace (parallel to `idempotency_key`, not an alias) and no targeting effect.

### `…Enum` types are string unions, not enums

Generated type aliases whose names end in `Enum` — e.g. `FilterRelationEnum` (`">" | "<" | "=" | …`), `OperatorOperatorEnum` (`"OR" | "AND"`), and the `target_channel` types `NotificationTargetChannelEnum` / `BasicNotificationTargetChannelEnum` (`"push" | "email" | "sms"`) — are **TypeScript string-literal unions, not runtime `enum`s**. Assign the literal string directly; there is no enum object to import and no cast is required:

```typescript
const filter: Onesignal.Filter = { field: 'tag', key: 'level', relation: '>', value: '10' };
const operator: Onesignal.Operator = { operator: 'AND' };

const notification = new Onesignal.Notification();
notification.target_channel = 'push'; // not NotificationTargetChannelEnum.Push
```

TypeScript still checks the literal against the allowed set — `relation: '>'` compiles, `relation: 'gt'` is a compile error — so you keep autocomplete and type-safety without `enum` syntax or casts.

# **cancelNotification**
> GenericSuccessBoolResponse cancelNotification(appId, notificationId)

Used to stop a scheduled or currently outgoing notification

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const notificationId: string = "b3a0c8bd-3a4c-4b22-9a73-3f1a8c2d1b88";

try {
  const response = await apiInstance.cancelNotification(appId, notificationId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("cancelNotification failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **notificationId** | [**string**] |  | defaults to undefined

### Return type

**GenericSuccessBoolResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **copyTemplateToApp**
> TemplateResource copyTemplateToApp(templateId, appId, copyTemplateRequest)

Copy a template to a destination app.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const templateId: string = "e4d3c2b1-a09f-4f1e-8d7c-6b5a4f3e2d1c";
// string
const appId: string = "YOUR_APP_ID";
// CopyTemplateRequest
const copyTemplateRequest: Onesignal.CopyTemplateRequest = {
    target_app_id: "YOUR_TARGET_APP_ID",
  };

try {
  const response = await apiInstance.copyTemplateToApp(templateId, appId, copyTemplateRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("copyTemplateToApp failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] |  | defaults to undefined
 **appId** | [**string**] |  | defaults to undefined
 **copyTemplateRequest** | **CopyTemplateRequest** |  |

### Return type

**TemplateResource**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createAlias**
> UserIdentityBody createAlias(appId, aliasLabel, aliasId, userIdentityBody)

Upserts one or more Aliases to an existing User identified by (:alias_label, :alias_id).

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";
// UserIdentityBody
const userIdentityBody: Onesignal.UserIdentityBody = {};

try {
  const response = await apiInstance.createAlias(appId, aliasLabel, aliasId, userIdentityBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createAlias failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined
 **userIdentityBody** | **UserIdentityBody** |  |

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createAliasBySubscription**
> UserIdentityBody createAliasBySubscription(appId, subscriptionId, userIdentityBody)

Upserts one or more Aliases for the User identified by :subscription_id.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const subscriptionId: string = "7e4c5b9a-1f60-4d07-9b1a-2e8c8d2cae51";
// UserIdentityBody
const userIdentityBody: Onesignal.UserIdentityBody = {};

try {
  const response = await apiInstance.createAliasBySubscription(appId, subscriptionId, userIdentityBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createAliasBySubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **subscriptionId** | [**string**] |  | defaults to undefined
 **userIdentityBody** | **UserIdentityBody** |  |

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createApiKey**
> CreateApiKeyResponse createApiKey(appId, createApiKeyRequest)

Use this API to create a new App API Key (also called a Rich Authentication Token) for a specific OneSignal app. These keys are used to authenticate API requests at the app level and offer enhanced security features, including optional IP allowlisting.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// CreateApiKeyRequest
const createApiKeyRequest: Onesignal.CreateApiKeyRequest = {};

try {
  const response = await apiInstance.createApiKey(appId, createApiKeyRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createApiKey failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **createApiKeyRequest** | **CreateApiKeyRequest** |  |

### Return type

**CreateApiKeyResponse**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createApp**
> App createApp(app)

Creates a new OneSignal app

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// App
const app: Onesignal.App = {};

try {
  const response = await apiInstance.createApp(app);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createApp failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **app** | **App** |  |

### Return type

**App**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createCustomEvents**
> object createCustomEvents(appId, customEventsRequest)

The Custom Events API allows you to record user events. Custom events can represent any action users take in your application, such as completing a purchase, viewing content, or achieving milestones.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// CustomEventsRequest
const customEventsRequest: Onesignal.CustomEventsRequest = {
    events: [
      {
        name: "YOUR_NAME",
      },
    ],
  };

try {
  const response = await apiInstance.createCustomEvents(appId, customEventsRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createCustomEvents failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **customEventsRequest** | **CustomEventsRequest** |  |

### Return type

**object**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createInAppMessage**
> InAppMessageIdResponse createInAppMessage(appId, createInAppMessageRequest)

Create a custom HTML in-app message with a schedule, audience, and triggers. Returns the `id` of the new in-app message. The in-app message is shown full screen with no margin.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// CreateInAppMessageRequest
const createInAppMessageRequest: Onesignal.CreateInAppMessageRequest = {
    is_draft: true,
    in_app_message: {
      name: "YOUR_IN_APP_MESSAGE_NAME",
      display_duration: 0,
      html: "YOUR_HTML",
    },
  };

try {
  const response = await apiInstance.createInAppMessage(appId, createInAppMessageRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createInAppMessage failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **createInAppMessageRequest** | **CreateInAppMessageRequest** |  |

### Return type

**InAppMessageIdResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createJourney**
> Journey createJourney(appId, createJourneyRequest)

The Journeys API is in beta. Endpoints and response fields can still change. Create a new journey with an audience and a node graph. Journeys are always created in the draft state. The authenticated App API key must have permission to create journeys.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// CreateJourneyRequest
const createJourneyRequest: Onesignal.CreateJourneyRequest = {
    name: "YOUR_NAME",
  };

try {
  const response = await apiInstance.createJourney(appId, createJourneyRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createJourney failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **createJourneyRequest** | **CreateJourneyRequest** |  |

### Return type

**Journey**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**422** | Unprocessable Entity. The error code journey-too-deeply-nested means that the journey nests branching steps too deeply for the API to represent. Use the dashboard to view or edit the journey. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createNotification**
> CreateNotificationSuccessResponse createNotification(notification)

Sends notifications to your users.  **Target by External ID (push example):** set `include_aliases` to `{ \"external_id\": [\"your-user-id\"] }` and set `target_channel` to `push` (or `email` / `sms` for those channels). Alias object keys must match API labels exactly (for example `external_id`, not camelCase).  **Do not confuse** the notification-level `external_id` field with External ID targeting: top-level `external_id` / `idempotency_key` are for idempotent notification requests only, not for selecting recipients.  **Targeting compatibility:** `include_aliases` must not be combined with other targeting modes (segments, filters, subscription IDs, legacy player IDs, etc.). Clients should send only one targeting strategy per request. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';
import { randomUUID } from 'node:crypto';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

const notification = new Onesignal.Notification();
notification.app_id = 'YOUR_APP_ID';
notification.contents = { en: 'Hello from OneSignal!' };
notification.headings = { en: 'Push Notification' };
// Target by External ID: alias keys must match the API (external_id, not externalId).
notification.include_aliases = { external_id: ['YOUR_USER_EXTERNAL_ID'] };
notification.target_channel = 'push';
// Idempotency key: a client-generated UUID that lets you safely retry on network failure.
// If two requests arrive with the same key inside the 30-day window, only the first is sent
// and the second returns the original response. `randomUUID` is imported from `node:crypto`
// (available on Node 14.17+) — DO NOT reuse keys across logically distinct sends.
notification.idempotency_key = randomUUID();

try {
  const response = await apiInstance.createNotification(notification);
  // `response.id` discriminates the two HTTP 200 shapes. A falsy value (empty string,
  // null, or undefined) means no notification was created (e.g. all targets were
  // unreachable / not subscribed). `response.errors` is polymorphic: a `string[]` in the
  // no-subscribers case, or an object keyed by recipient-identifier type
  // (`invalid_player_ids`, `invalid_external_user_ids`, `invalid_aliases`, …) when the
  // notification WAS created but some recipients were skipped.
  if (!response.id) {
    console.warn("Notification was not sent:", response.errors);
  } else if (response.errors) {
    console.log("Notification created:", response.id, "(partial failures:", response.errors, ")");
  } else {
    console.log("Notification created:", response.id);
  }
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createNotification failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```

#### Using `createNotificationWithRetry` (preferred for safe, idempotent retries)

The `createNotificationWithRetry` method mirrors `createNotification` but generates the `idempotency_key` for you, transparently retries transient failures (HTTP 429 / 503 / transport errors) with the **same** key, and reports via `wasReplayed` whether the server answered from a previously-completed request.

```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const client = new Onesignal.DefaultApi(configuration);

const notification = new Onesignal.Notification();
notification.app_id = 'YOUR_APP_ID';
notification.contents = { en: 'Hello from OneSignal!' };
notification.headings = { en: 'Push Notification' };
notification.include_aliases = { external_id: ['YOUR_USER_EXTERNAL_ID'] };
notification.target_channel = 'push';
// No idempotency_key set: the helper generates a UUIDv4 and reuses it across retries.
// Set your own (e.g. an order ID) to also dedup across process restarts.

try {
  // maxRetries / baseDelayMs are optional (defaults: 3 retries, 1000ms backoff base).
  const result = await client.createNotificationWithRetry(notification, { maxRetries: 5, baseDelayMs: 500 });
  if (result.wasReplayed) {
    console.log("Server replayed a prior send (no duplicate):", result.response.id);
  } else {
    console.log("Notification created:", result.response.id);
  }
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    console.error("createNotificationWithRetry failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **notification** | **Notification** |  |

### Return type

**CreateNotificationSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK, invalid_aliases, or No Subscribed Players If a message was successfully created, you will get a 200 response with a non-empty &#x60;id&#x60; for the notification. If the 200 response contains &#x60;invalid_aliases&#x60;, that marks devices that exist in the provided app_id but are no longer subscribed. If &#x60;id&#x60; is an empty string, no notification was created: check the &#x60;errors&#x60; array (for example messages such as \&quot;All included players are not subscribed\&quot;) even though HTTP status is still 200. This can happen when alias keys are wrong, External IDs do not resolve to subscribed users, or other validation issues. If no id is returned, then a message was not created and the targeted User IDs do not exist under the provided app_id. Any User IDs sent in the request that do not exist under the specified app_id will be ignored.  |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createSegment**
> CreateSegmentSuccessResponse createSegment(appId, segment)

Create a segment visible and usable in the dashboard and API - Required: OneSignal Paid Plan The Create Segment method is used when you want your server to programmatically create a segment instead of using the OneSignal Dashboard UI. Just like creating Segments from the dashboard you can pass in filters with multiple \"AND\" or \"OR\" operator\'s. &#x1F6A7; Does Not Update Segments This endpoint will only create segments, it does not edit or update currently created Segments. You will need to use the Delete Segment endpoint and re-create it with this endpoint to edit. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// Segment (optional)
const segment: Onesignal.Segment = {
    name: "Inactive 30 days",
    filters: [
      {},
    ],
  };

try {
  const response = await apiInstance.createSegment(appId, segment);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createSegment failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **segment** | **Segment** |  |

### Return type

**CreateSegmentSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createSubscription**
> SubscriptionBody createSubscription(appId, aliasLabel, aliasId, subscriptionBody)

Creates a new Subscription under the User provided. Useful to add email addresses and SMS numbers to the User.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";
// SubscriptionBody
const subscriptionBody: Onesignal.SubscriptionBody = {};

try {
  const response = await apiInstance.createSubscription(appId, aliasLabel, aliasId, subscriptionBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createSubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined
 **subscriptionBody** | **SubscriptionBody** |  |

### Return type

**SubscriptionBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | CREATED |  -  |
**202** | ACCEPTED |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Operation is not permitted due to user having the maximum number of subscriptions assigned |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createTemplate**
> TemplateResource createTemplate(createTemplateRequest)

Create reusable message templates for push, email, and SMS channels.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// CreateTemplateRequest
const createTemplateRequest: Onesignal.CreateTemplateRequest = {
    app_id: "YOUR_APP_ID",
    name: "YOUR_NAME",
    contents: {},
  };

try {
  const response = await apiInstance.createTemplate(createTemplateRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createTemplate failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createTemplateRequest** | **CreateTemplateRequest** |  |

### Return type

**TemplateResource**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**422** | Unprocessable Entity |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **createUser**
> User createUser(appId, user)

Creates a User, optionally Subscriptions owned by the User as well as Aliases. Aliases provided in the payload will be used to look up an existing User.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// User
const user: Onesignal.User = {};

try {
  const response = await apiInstance.createUser(appId, user);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("createUser failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Reading the 409 conflict metadata

A `409` from this endpoint deserializes to a typed `Onesignal.CreateUserConflictResponse` on `e.body`. The `e.errorMessages` getter flattens each error to its `title`/`code` and omits the structured `meta` object (currently `conflicting_aliases`); read it from the typed body:

```typescript
if (e instanceof Onesignal.ApiException && e.code === 409) {
  const conflict = e.body as Onesignal.CreateUserConflictResponse;
  conflict.errors?.forEach((err) =>
    console.log(err.title, err.meta?.conflicting_aliases));
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **user** | **User** |  |

### Return type

**User**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | CREATED |  -  |
**201** | CREATED |  -  |
**202** | ACCEPTED |  -  |
**400** | Bad Request |  -  |
**409** | Multiple User Identity Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteAlias**
> UserIdentityBody deleteAlias(appId, aliasLabel, aliasId, aliasLabelToDelete)

Deletes an alias by alias label

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";
// string
const aliasLabelToDelete: string = "external_id";

try {
  const response = await apiInstance.deleteAlias(appId, aliasLabel, aliasId, aliasLabelToDelete);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteAlias failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined
 **aliasLabelToDelete** | [**string**] |  | defaults to undefined

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteApiKey**
> object deleteApiKey(appId, tokenId)

Delete a specific Rich Authentication Token (App API Key) for a OneSignal app. Requires your Organization API Key and the token’s unique ID, not the token value itself.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const tokenId: string = "0aa1b2c3-d4e5-46f7-8899-aabbccddeeff";

try {
  const response = await apiInstance.deleteApiKey(appId, tokenId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteApiKey failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **tokenId** | [**string**] |  | defaults to undefined

### Return type

**object**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteInAppMessage**
> InAppMessageDeleteResponse deleteInAppMessage(appId, inAppMessageId)

Permanently delete an in-app message by its UUID. Deletion cannot be undone. An in-app message used by a Journey cannot be deleted.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the in-app message to delete.
const inAppMessageId: string = "YOUR_IN_APP_MESSAGE_ID";

try {
  const response = await apiInstance.deleteInAppMessage(appId, inAppMessageId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteInAppMessage failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **inAppMessageId** | [**string**] | UUID of the in-app message to delete. | defaults to undefined

### Return type

**InAppMessageDeleteResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteJourney**
> GenericSuccessBoolResponse deleteJourney(appId, journeyId)

The Journeys API is in beta. Endpoints and response fields can still change. Permanently delete a journey by its UUID. Returns { \"success\": true } on success. The authenticated App API key must have permission to delete journeys. Deleting a journey stops any in-flight users and cannot be undone. Archive a running journey instead if you need to keep its data.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey to delete.
const journeyId: string = "YOUR_JOURNEY_ID";

try {
  const response = await apiInstance.deleteJourney(appId, journeyId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteJourney failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey to delete. | defaults to undefined

### Return type

**GenericSuccessBoolResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteSegment**
> GenericSuccessBoolResponse deleteSegment(appId, segmentId)

Delete a segment (not user devices) - Required: OneSignal Paid Plan You can delete a segment under your app by calling this API. You must provide an API key in the Authorization header that has admin access on the app. The segment_id can be found in the URL of the segment when viewing it in the dashboard. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | The segment\'s unique identifier. In the dashboard, go to Audience > Segments, open the segment\'s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\'s URL in the dashboard.
const segmentId: string = "d6c5a3e1-9f17-44a1-9d10-7c0e4a2b1c8e";

try {
  const response = await apiInstance.deleteSegment(appId, segmentId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteSegment failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **segmentId** | [**string**] | The segment\&#39;s unique identifier. In the dashboard, go to Audience &gt; Segments, open the segment\&#39;s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\&#39;s URL in the dashboard. | defaults to undefined

### Return type

**GenericSuccessBoolResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteSubscription**
> void deleteSubscription(appId, subscriptionId)

Deletes the Subscription.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const subscriptionId: string = "7e4c5b9a-1f60-4d07-9b1a-2e8c8d2cae51";

try {
  const response = await apiInstance.deleteSubscription(appId, subscriptionId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteSubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **subscriptionId** | [**string**] |  | defaults to undefined

### Return type

**void**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | ACCEPTED |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteTemplate**
> GenericSuccessBoolResponse deleteTemplate(templateId, appId)

Delete a template by id.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const templateId: string = "e4d3c2b1-a09f-4f1e-8d7c-6b5a4f3e2d1c";
// string
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.deleteTemplate(templateId, appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteTemplate failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] |  | defaults to undefined
 **appId** | [**string**] |  | defaults to undefined

### Return type

**GenericSuccessBoolResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **deleteUser**
> void deleteUser(appId, aliasLabel, aliasId)

Removes the User identified by (:alias_label, :alias_id), and all Subscriptions and Aliases

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";

try {
  const response = await apiInstance.deleteUser(appId, aliasLabel, aliasId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("deleteUser failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined

### Return type

**void**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **duplicateJourney**
> Journey duplicateJourney(appId, journeyId, duplicateJourneyRequest)

The Journeys API is in beta. Endpoints and response fields can still change. Copy an existing journey into a new draft. The source does not change. The copy is always a draft, and started_at and archived_at are null. If you omit the body, or omit overrides, the copy keeps the source description, audience, nodes, early_exit, and reentry_rules. The copy takes the source name plus \" (Copy)\". The copy does not keep schedule. Send schedule under overrides to set it. Server-controlled fields are rejected with 400. The authenticated App API key must have permission to create journeys.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey to copy.
const journeyId: string = "YOUR_JOURNEY_ID";
// DuplicateJourneyRequest (optional)
const duplicateJourneyRequest: Onesignal.DuplicateJourneyRequest = {};

try {
  const response = await apiInstance.duplicateJourney(appId, journeyId, duplicateJourneyRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("duplicateJourney failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey to copy. | defaults to undefined
 **duplicateJourneyRequest** | **DuplicateJourneyRequest** |  |

### Return type

**Journey**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity. The error code journey-too-deeply-nested means that the journey nests branching steps too deeply for the API to represent. Use the dashboard to view or edit the journey. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **estimateNotificationRecipients**
> EstimateNotificationRecipientsSuccessResponse estimateNotificationRecipients(estimateNotificationRecipientsRequest)

Returns the estimated number of recipients for a notification\'s targeting, without creating or sending anything. The returned `count` reflects the same audience-size estimate you would see under \"Choose your target audience\" when composing a message. It is based on the user targeting method you\'ve set and the specific platforms the message is targeted to send to. This endpoint only supports a subset of targeting parameters: `included_segments` is required (its `\"All\"` shorthand targets every subscriber), and `excluded_segments`, `filters`, `include_aliases`, and `target_channel` narrow that audience further. Use `target_channel` to select platforms. `include_subscription_ids` and the other raw subscription id/token fields, and the individual `isIos` / `isAndroid` / etc. platform flags, are not supported. All other notification fields (content, delivery options, and so on) are accepted, but ignored. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// EstimateNotificationRecipientsRequest
const estimateNotificationRecipientsRequest: Onesignal.EstimateNotificationRecipientsRequest = null;

try {
  const response = await apiInstance.estimateNotificationRecipients(estimateNotificationRecipientsRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("estimateNotificationRecipients failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **estimateNotificationRecipientsRequest** | **EstimateNotificationRecipientsRequest** |  |

### Return type

**EstimateNotificationRecipientsSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **exportEvents**
> ExportEventsSuccessResponse exportEvents(notificationId, appId)

Generate a compressed CSV report of all of the events data for a notification. This will return a URL immediately upon success but it may take several minutes for the CSV to become available at that URL depending on the volume of data. Only one export can be in-progress per OneSignal account at any given time.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The ID of the notification to export events from.
const notificationId: string = "b3a0c8bd-3a4c-4b22-9a73-3f1a8c2d1b88";
// string | The ID of the app that the notification belongs to.
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.exportEvents(notificationId, appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("exportEvents failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **notificationId** | [**string**] | The ID of the notification to export events from. | defaults to undefined
 **appId** | [**string**] | The ID of the app that the notification belongs to. | defaults to undefined

### Return type

**ExportEventsSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **exportSubscriptions**
> ExportSubscriptionsSuccessResponse exportSubscriptions(appId, exportSubscriptionsRequestBody)

Generate a compressed CSV export of all of your current user data This method can be used to generate a compressed CSV export of all of your current user data. It is a much faster alternative than retrieving this data using the /players API endpoint. The file will be compressed using GZip. The file may take several minutes to generate depending on the number of users in your app. The URL generated will be available for 3 days and includes random v4 uuid as part of the resource name to be unguessable. &#x1F6A7; 403 Error Responses          You can test if it is complete by making a GET request to the csv_file_url value. This file may take time to generate depending on how many device records are being pulled. If the file is not ready, a 403 error will be returned. Otherwise the file itself will be returned. &#x1F6A7; Requires Authentication Key Requires your OneSignal App\'s REST API Key, available in Keys & IDs. &#x1F6A7; Concurrent Exports Only one concurrent export is allowed per OneSignal account. Please ensure you have successfully downloaded the .csv.gz file before exporting another app. CSV File Format: - Default Columns:   | Field | Details |   | --- | --- |   | id | OneSignal Player Id |   | identifier | Push Token |   | session_count | Number of times they visited the app or site   | language | Device language code |   | timezone | Number of seconds away from UTC. Example: -28800 |   | game_version | Version of your mobile app gathered from Android Studio versionCode in your App/build.gradle and iOS uses kCFBundleVersionKey in Xcode. |   | device_os | Device Operating System Version. Example: 80 = Chrome 80, 9 = Android 9 |   | device_type | Device Operating System Type |   | device_model | Device Hardware String Code. Example: Mobile Web Subscribers will have `Linux armv` |   | ad_id | Based on the Google Advertising Id for Android, identifierForVendor for iOS. OptedOut means user turned off Advertising tracking on the device. |   | tags | Current OneSignal Data Tags on the device. |   | last_active | Date and time the user last opened the mobile app or visited the site. |   | playtime | Total amount of time in seconds the user had the mobile app open. |   | amount_spent |  Mobile only - amount spent in USD on In-App Purchases. |    | created_at | Date and time the device record was created in OneSignal. Mobile - first time they opened the app with OneSignal SDK. Web - first time the user subscribed to the site. |   | invalid_identifier | t = unsubscribed, f = subscibed |   | badge_count | Current number of badges on the device | - Extra Columns: set extra_fields in the request body. The extra_fields description lists the supported values. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The app ID that you want to export devices from
const appId: string = "YOUR_APP_ID";
// ExportSubscriptionsRequestBody (optional)
const exportSubscriptionsRequestBody: Onesignal.ExportSubscriptionsRequestBody = {};

try {
  const response = await apiInstance.exportSubscriptions(appId, exportSubscriptionsRequestBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("exportSubscriptions failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The app ID that you want to export devices from | defaults to undefined
 **exportSubscriptionsRequestBody** | **ExportSubscriptionsRequestBody** |  |

### Return type

**ExportSubscriptionsSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Exports are disabled for this app because it exceeded a limit. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getAliases**
> UserIdentityBody getAliases(appId, aliasLabel, aliasId)

Lists all Aliases for the User identified by (:alias_label, :alias_id).

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";

try {
  const response = await apiInstance.getAliases(appId, aliasLabel, aliasId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getAliases failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getAliasesBySubscription**
> UserIdentityBody getAliasesBySubscription(appId, subscriptionId)

Lists all Aliases for the User identified by :subscription_id.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const subscriptionId: string = "7e4c5b9a-1f60-4d07-9b1a-2e8c8d2cae51";

try {
  const response = await apiInstance.getAliasesBySubscription(appId, subscriptionId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getAliasesBySubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **subscriptionId** | [**string**] |  | defaults to undefined

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getApp**
> App getApp(appId)

View the details of a single OneSignal app

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | An app id
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.getApp(appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getApp failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | An app id | defaults to undefined

### Return type

**App**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getApps**
> Array<App> getApps()

View the details of all of your current OneSignal apps

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

try {
  const response = await apiInstance.getApps();
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getApps failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters
This endpoint does not need any parameter.

### Return type

**Array<App>**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getEmailProviderMetrics**
> EmailProviderMetricsResponse getEmailProviderMetrics(appId, domain, start, end)

Email delivery, opens, clicks, bounces, failures, and spam complaints broken down by inbox provider (Gmail, Outlook, Yahoo, Apple, and more) to pinpoint where deliverability problems are coming from. Metrics are reported for a single sending domain over the requested time range. `start` must be before `end` and no more than 365 days ago. `providers` is empty when the domain is not found for the app or is not currently active for sending. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | The sending domain to report on. Must be an email domain configured for this app.
const domain: string = "mail.example.com";
// string | Start of the reporting window, as an ISO 8601 timestamp (for example, `2026-08-01T00:00:00Z`).
const start: string = '2026-08-01T00:00:00Z';
// string | End of the reporting window, as an ISO 8601 timestamp (for example, `2026-08-08T00:00:00Z`).
const end: string = '2026-08-08T00:00:00Z';

try {
  const response = await apiInstance.getEmailProviderMetrics(appId, domain, start, end);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getEmailProviderMetrics failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **domain** | [**string**] | The sending domain to report on. Must be an email domain configured for this app. | defaults to undefined
 **start** | [**string**] | Start of the reporting window, as an ISO 8601 timestamp (for example, &#x60;2026-08-01T00:00:00Z&#x60;). | defaults to undefined
 **end** | [**string**] | End of the reporting window, as an ISO 8601 timestamp (for example, &#x60;2026-08-08T00:00:00Z&#x60;). | defaults to undefined

### Return type

**EmailProviderMetricsResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getEmailProviderMetricsTimeseries**
> EmailProviderMetricsTimeseriesResponse getEmailProviderMetricsTimeseries(appId, domain, start, end, granularity, providers)

Email delivery, opens, clicks, bounces, failures, and spam complaints for a sending domain over time, bucketed by hour, day, or month. Use `providers[]` to narrow the totals to specific inbox providers (Gmail, Outlook, Yahoo, Apple, and more) and track how deliverability to them changes. Each event\'s metrics are totaled across the requested providers, or across all providers when none are given. `start` must be before `end` and no more than 365 days ago, or 60 days ago for `hourly` granularity. `events` is empty when the domain is not found for the app or is not currently active for sending. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | The sending domain to report on. Must be an email domain configured for this app.
const domain: string = "mail.example.com";
// string | Start of the reporting window, as an ISO 8601 timestamp (for example, `2026-08-01T00:00:00Z`).
const start: string = '2026-08-01T00:00:00Z';
// string | End of the reporting window, as an ISO 8601 timestamp (for example, `2026-08-08T00:00:00Z`).
const end: string = '2026-08-08T00:00:00Z';
// 'hourly' | 'daily' | 'monthly' | The size of each time bucket. Hourly data is only available for the last 60 days.
const granularity: 'hourly' | 'daily' | 'monthly' = "daily";
// Array<string> | Inbox providers to include in the totals. Omit to include all providers. Accepted values: `apple`, `att`, `canadian`, `chinese`, `comcast`, `free_fr`, `french`, `german`, `gmail`, `google_workspace`, `googlers`, `inbox_lv`, `italian`, `japanese`, `outlook_365`, `outlook_eu`, `outlook_us`, `proton`, `rackspace`, `russian`, `uk`, `united_online`, `yahoo_eu`, `yahoo_us`, `other_eu`, `other_us`, and `other`. Example: providers[]=gmail&providers[]=yahoo_us  (optional)
const providers: Onesignal.Array<string> = [
    "gmail",
  ];

try {
  const response = await apiInstance.getEmailProviderMetricsTimeseries(appId, domain, start, end, granularity, providers);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getEmailProviderMetricsTimeseries failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **domain** | [**string**] | The sending domain to report on. Must be an email domain configured for this app. | defaults to undefined
 **start** | [**string**] | Start of the reporting window, as an ISO 8601 timestamp (for example, &#x60;2026-08-01T00:00:00Z&#x60;). | defaults to undefined
 **end** | [**string**] | End of the reporting window, as an ISO 8601 timestamp (for example, &#x60;2026-08-08T00:00:00Z&#x60;). | defaults to undefined
 **granularity** | [**&#39;hourly&#39; | &#39;daily&#39; | &#39;monthly&#39;**]**Array<&#39;hourly&#39; &#124; &#39;daily&#39; &#124; &#39;monthly&#39;>** | The size of each time bucket. Hourly data is only available for the last 60 days. | defaults to undefined
 **providers** | **Array<string>** | Inbox providers to include in the totals. Omit to include all providers. Accepted values: &#x60;apple&#x60;, &#x60;att&#x60;, &#x60;canadian&#x60;, &#x60;chinese&#x60;, &#x60;comcast&#x60;, &#x60;free_fr&#x60;, &#x60;french&#x60;, &#x60;german&#x60;, &#x60;gmail&#x60;, &#x60;google_workspace&#x60;, &#x60;googlers&#x60;, &#x60;inbox_lv&#x60;, &#x60;italian&#x60;, &#x60;japanese&#x60;, &#x60;outlook_365&#x60;, &#x60;outlook_eu&#x60;, &#x60;outlook_us&#x60;, &#x60;proton&#x60;, &#x60;rackspace&#x60;, &#x60;russian&#x60;, &#x60;uk&#x60;, &#x60;united_online&#x60;, &#x60;yahoo_eu&#x60;, &#x60;yahoo_us&#x60;, &#x60;other_eu&#x60;, &#x60;other_us&#x60;, and &#x60;other&#x60;. Example: providers[]&#x3D;gmail&amp;providers[]&#x3D;yahoo_us  | (optional) defaults to undefined

### Return type

**EmailProviderMetricsTimeseriesResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getEmailReputation**
> EmailReputationResponse getEmailReputation(appId)

The email bounce and spam complaint rates received for the app over the last 24 hours, 7 days, and 30 days. Rates are expressed as fractions of successfully delivered emails (for example, `0.02` means 2%). A window reports `0` for both rates when the app has not successfully delivered any email in that period. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.getEmailReputation(appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getEmailReputation failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined

### Return type

**EmailReputationResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getJourneySchema**
> JourneySchemaResponse getJourneySchema(operation)

Retrieve the JSON Schema for a Journey authoring operation without authentication or app context. The response identifies the document to validate. Schema retrieval does not validate permissions or business rules for a later write.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// 'create' | 'duplicate' | 'update' | 'update_node' | The authoring operation whose schema you need.
const operation: 'create' | 'duplicate' | 'update' | 'update_node' = "create";

try {
  const response = await apiInstance.getJourneySchema(operation);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getJourneySchema failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **operation** | [**&#39;create&#39; | &#39;duplicate&#39; | &#39;update&#39; | &#39;update_node&#39;**]**Array<&#39;create&#39; &#124; &#39;duplicate&#39; &#124; &#39;update&#39; &#124; &#39;update_node&#39;>** | The authoring operation whose schema you need. | defaults to undefined

### Return type

**JourneySchemaResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The schema and its applicability. |  -  |
**400** | Missing or unsupported operation. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getNotification**
> NotificationWithMeta getNotification(appId, notificationId)

View the details of a single notification and outcomes associated with it

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const notificationId: string = "b3a0c8bd-3a4c-4b22-9a73-3f1a8c2d1b88";

try {
  const response = await apiInstance.getNotification(appId, notificationId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getNotification failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **notificationId** | [**string**] |  | defaults to undefined

### Return type

**NotificationWithMeta**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getNotificationHistory**
> NotificationHistorySuccessResponse getNotificationHistory(notificationId, getNotificationHistoryRequestBody)

-> View the devices sent a message - OneSignal Paid Plan Required This method will return all devices that were sent the given notification_id of an Email or Push Notification if used within 7 days of the date sent. After 7 days of the sending date, the message history data will be unavailable. After a successful response is received, the destination url may be polled until the file becomes available. Most exports are done in ~1-3 minutes, so setting a poll interval of 10 seconds should be adequate. For use cases that are not meant to be consumed by a script, an email will be sent to the supplied email address. &#x1F6A7; Requirements A OneSignal Paid Plan. Turn on Send History via OneSignal API in Settings -> Analytics. Cannot get data before this was turned on. Must be called within 7 days after sending the message. Messages targeting under 1000 recipients will not have \"sent\" events recorded, but will show \"clicked\" events. Requires your OneSignal App\'s REST API Key, available in Keys & IDs.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The \"id\" of the message found in the Notification object
const notificationId: string = "b3a0c8bd-3a4c-4b22-9a73-3f1a8c2d1b88";
// GetNotificationHistoryRequestBody
const getNotificationHistoryRequestBody: Onesignal.GetNotificationHistoryRequestBody = {};

try {
  const response = await apiInstance.getNotificationHistory(notificationId, getNotificationHistoryRequestBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getNotificationHistory failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **notificationId** | [**string**] | The \&quot;id\&quot; of the message found in the Notification object | defaults to undefined
 **getNotificationHistoryRequestBody** | **GetNotificationHistoryRequestBody** |  |

### Return type

**NotificationHistorySuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getNotifications**
> NotificationSlice getNotifications(appId, limit, offset, kind, timeOffset)

View the details of multiple notifications

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The app ID that you want to view notifications from
const appId: string = "YOUR_APP_ID";
// number | How many notifications to return.  Max is 50.  Default is 50. (optional)
const limit: number = 10;
// number | Page offset.  Default is 0.  Results are sorted by queued_at in descending order.  queued_at is a representation of the time that the notification was queued at. (optional)
const offset: number = 0;
// 0 | 1 | 3 | Kind of notifications returned:   * unset - All notification types (default)   * `0` - Dashboard only   * `1` - API only   * `3` - Automated only  (optional)
const kind: 0 | 1 | 3 = 0;
// string | Time-offset pagination cursor for sequential pulls of all messages.  Accepts either an ISO 8601 formatted timestamp (e.g. `2025-01-01T00:00:00.000Z`) or the opaque Base64 cursor token returned as `next_time_offset` in a prior response.  When set, results are sorted ascending by send_after and the standard `offset` parameter cannot be used.  Repeat the request with each `next_time_offset` until an empty notifications array is returned. (optional)
const timeOffset: string = "2025-01-01T00:00:00.000Z";

try {
  const response = await apiInstance.getNotifications(appId, limit, offset, kind, timeOffset);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getNotifications failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The app ID that you want to view notifications from | defaults to undefined
 **limit** | [**number**] | How many notifications to return.  Max is 50.  Default is 50. | (optional) defaults to undefined
 **offset** | [**number**] | Page offset.  Default is 0.  Results are sorted by queued_at in descending order.  queued_at is a representation of the time that the notification was queued at. | (optional) defaults to undefined
 **kind** | [**0 | 1 | 3**]**Array<0 &#124; 1 &#124; 3>** | Kind of notifications returned:   * unset - All notification types (default)   * &#x60;0&#x60; - Dashboard only   * &#x60;1&#x60; - API only   * &#x60;3&#x60; - Automated only  | (optional) defaults to undefined
 **timeOffset** | [**string**] | Time-offset pagination cursor for sequential pulls of all messages.  Accepts either an ISO 8601 formatted timestamp (e.g. &#x60;2025-01-01T00:00:00.000Z&#x60;) or the opaque Base64 cursor token returned as &#x60;next_time_offset&#x60; in a prior response.  When set, results are sorted ascending by send_after and the standard &#x60;offset&#x60; parameter cannot be used.  Repeat the request with each &#x60;next_time_offset&#x60; until an empty notifications array is returned. | (optional) defaults to undefined

### Return type

**NotificationSlice**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getOutcomes**
> OutcomesData getOutcomes(appId, outcomeNames, outcomeNames2, outcomeTimeRange, outcomePlatforms, outcomeAttribution)

View the details of all the outcomes associated with your app  &#x1F6A7; Requires Authentication Key Requires your OneSignal App\'s REST API Key, available in Keys & IDs.  &#x1F6A7; Outcome Data Limitations Outcomes are only accessible for around 30 days before deleted from our servers. You will need to export this data every month if you want to keep it. 

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | Required Comma-separated list of names and the value (sum/count) for the returned outcome data. Note: Clicks only support count aggregation. For out-of-the-box OneSignal outcomes such as click and session duration, please use the \"os\" prefix with two underscores. For other outcomes, please use the name specified by the user. Example:os__session_duration.count,os__click.count,CustomOutcomeName.sum 
const outcomeNames: string = "os__session_duration.count,os__click.count";
// string | Optional If outcome names contain any commas, then please specify only one value at a time. Example: outcome_names[]=os__click.count&outcome_names[]=Sales, Purchase.count where \"Sales, Purchase\" is the custom outcomes with a comma in the name.  (optional)
const outcomeNames2: string = "os__session_duration.count";
// string | Optional Time range for the returned data. The values can be 1h (for the last 1 hour data), 1d (for the last 1 day data), or 1mo (for the last 1 month data). Default is 1h if the parameter is omitted.  (optional)
const outcomeTimeRange: string = "1d";
// string | Optional Platform id. Refer device\'s platform ids for values. Example: outcome_platform=0 for iOS outcome_platform=7,8 for Safari and Firefox Default is data from all platforms if the parameter is omitted.  (optional)
const outcomePlatforms: string = "0,1";
// string | Optional Attribution type for the outcomes. The values can be direct or influenced or unattributed. Example: outcome_attribution=direct Default is total (returns direct+influenced+unattributed) if the parameter is omitted.  (optional)
const outcomeAttribution: string = "direct";

try {
  const response = await apiInstance.getOutcomes(appId, outcomeNames, outcomeNames2, outcomeTimeRange, outcomePlatforms, outcomeAttribution);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getOutcomes failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **outcomeNames** | [**string**] | Required Comma-separated list of names and the value (sum/count) for the returned outcome data. Note: Clicks only support count aggregation. For out-of-the-box OneSignal outcomes such as click and session duration, please use the \&quot;os\&quot; prefix with two underscores. For other outcomes, please use the name specified by the user. Example:os__session_duration.count,os__click.count,CustomOutcomeName.sum  | defaults to undefined
 **outcomeNames2** | [**string**] | Optional If outcome names contain any commas, then please specify only one value at a time. Example: outcome_names[]&#x3D;os__click.count&amp;outcome_names[]&#x3D;Sales, Purchase.count where \&quot;Sales, Purchase\&quot; is the custom outcomes with a comma in the name.  | (optional) defaults to undefined
 **outcomeTimeRange** | [**string**] | Optional Time range for the returned data. The values can be 1h (for the last 1 hour data), 1d (for the last 1 day data), or 1mo (for the last 1 month data). Default is 1h if the parameter is omitted.  | (optional) defaults to undefined
 **outcomePlatforms** | [**string**] | Optional Platform id. Refer device\&#39;s platform ids for values. Example: outcome_platform&#x3D;0 for iOS outcome_platform&#x3D;7,8 for Safari and Firefox Default is data from all platforms if the parameter is omitted.  | (optional) defaults to undefined
 **outcomeAttribution** | [**string**] | Optional Attribution type for the outcomes. The values can be direct or influenced or unattributed. Example: outcome_attribution&#x3D;direct Default is total (returns direct+influenced+unattributed) if the parameter is omitted.  | (optional) defaults to undefined

### Return type

**OutcomesData**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getSegment**
> GetSegmentSuccessResponse getSegment(appId, segmentId, includeSegmentDetail)

Retrieve details for a single segment by its ID, including subscriber count and optionally segment metadata and filters.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | The segment\'s unique identifier. In the dashboard, go to Audience > Segments, open the segment\'s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\'s URL in the dashboard.
const segmentId: string = "d6c5a3e1-9f17-44a1-9d10-7c0e4a2b1c8e";
// boolean | Set to true to include segment metadata and filters in the response. (optional)
const includeSegmentDetail: boolean = true;

try {
  const response = await apiInstance.getSegment(appId, segmentId, includeSegmentDetail);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getSegment failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **segmentId** | [**string**] | The segment\&#39;s unique identifier. In the dashboard, go to Audience &gt; Segments, open the segment\&#39;s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\&#39;s URL in the dashboard. | defaults to undefined
 **includeSegmentDetail** | [**boolean**] | Set to true to include segment metadata and filters in the response. | (optional) defaults to undefined

### Return type

**GetSegmentSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getSegments**
> GetSegmentsSuccessResponse getSegments(appId, offset, limit)

Returns an array of segments from an app.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// number | Segments are listed in ascending order of created_at date. offset will omit that number of segments from the beginning of the list. Eg offset 5, will remove the 5 earliest created Segments. (optional)
const offset: number = 0;
// number | The amount of Segments in the response. Maximum 300. (optional)
const limit: number = 10;

try {
  const response = await apiInstance.getSegments(appId, offset, limit);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getSegments failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **offset** | [**number**] | Segments are listed in ascending order of created_at date. offset will omit that number of segments from the beginning of the list. Eg offset 5, will remove the 5 earliest created Segments. | (optional) defaults to undefined
 **limit** | [**number**] | The amount of Segments in the response. Maximum 300. | (optional) defaults to undefined

### Return type

**GetSegmentsSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **getUser**
> User getUser(appId, aliasLabel, aliasId)

Returns the User’s properties, Aliases, and Subscriptions.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";

try {
  const response = await apiInstance.getUser(appId, aliasLabel, aliasId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("getUser failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined

### Return type

**User**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **listAuditLogs**
> ListAuditLogsSuccessResponse listAuditLogs(organizationId, startTime, endTime, cursor, limit, appIds, actions, actorIds, actorEmails, targetTypes, targetIds, ipAddresses)

Retrieve a paginated, time-scoped list of audit log events for an organization. Requires an Enterprise plan with the audit logs entitlement enabled.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The UUID of the organization to retrieve audit logs for. Must match the authenticated Organization API Key.
const organizationId: string = "YOUR_ORG_ID";
// string | Start of the time range in ISO 8601 format (e.g. 2026-02-01T00:00:00Z). Required unless cursor is provided. Must be within the last 90 days. (optional)
const startTime: string = "2026-02-01T00:00:00Z";
// string | End of the time range in ISO 8601 format. Defaults to the current time. Must be after start_time. (optional)
const endTime: string = "2026-02-02T00:00:00Z";
// string | Pagination cursor returned in a previous response as next_cursor. When provided, start_time and end_time are ignored. (optional)
const cursor: string = "YOUR_NEXT_CURSOR";
// number | Maximum number of events to return per page. Minimum 1, maximum 100. Values outside this range are clamped automatically by the server. (optional)
const limit: number = 50;
// Array<string> | Filter events by app UUID. Accepts up to 10 values. Org-level events are always included. (optional)
const appIds: Onesignal.Array<string> = [
    "YOUR_APP_ID",
  ];
// Array<string> | Filter by action type (e.g. notification.sent, segment.created). Accepts up to 20 values. (optional)
const actions: Onesignal.Array<string> = [
    "notification.sent",
  ];
// Array<string> | Filter by actor UUID (the user or service that performed the action). Accepts up to 10 values. (optional)
const actorIds: Onesignal.Array<string> = [
    "YOUR_ACTOR_ID",
  ];
// Array<string> | Filter by actor email address. Accepts up to 10 values. (optional)
const actorEmails: Onesignal.Array<string> = [
    "admin@example.com",
  ];
// Array<string> | Filter by the type of resource the action was performed on (e.g. notification, segment, journey). Accepts up to 10 values. (optional)
const targetTypes: Onesignal.Array<string> = [
    "notification",
  ];
// Array<string> | Filter by the UUID of the resource the action was performed on. Accepts up to 10 values. (optional)
const targetIds: Onesignal.Array<string> = [
    "YOUR_TARGET_ID",
  ];
// Array<string> | Filter by the IP address the action originated from. Accepts up to 10 values. (optional)
const ipAddresses: Onesignal.Array<string> = [
    "203.0.113.42",
  ];

try {
  const response = await apiInstance.listAuditLogs(organizationId, startTime, endTime, cursor, limit, appIds, actions, actorIds, actorEmails, targetTypes, targetIds, ipAddresses);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("listAuditLogs failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **organizationId** | [**string**] | The UUID of the organization to retrieve audit logs for. Must match the authenticated Organization API Key. | defaults to undefined
 **startTime** | [**string**] | Start of the time range in ISO 8601 format (e.g. 2026-02-01T00:00:00Z). Required unless cursor is provided. Must be within the last 90 days. | (optional) defaults to undefined
 **endTime** | [**string**] | End of the time range in ISO 8601 format. Defaults to the current time. Must be after start_time. | (optional) defaults to undefined
 **cursor** | [**string**] | Pagination cursor returned in a previous response as next_cursor. When provided, start_time and end_time are ignored. | (optional) defaults to undefined
 **limit** | [**number**] | Maximum number of events to return per page. Minimum 1, maximum 100. Values outside this range are clamped automatically by the server. | (optional) defaults to undefined
 **appIds** | **Array<string>** | Filter events by app UUID. Accepts up to 10 values. Org-level events are always included. | (optional) defaults to undefined
 **actions** | **Array<string>** | Filter by action type (e.g. notification.sent, segment.created). Accepts up to 20 values. | (optional) defaults to undefined
 **actorIds** | **Array<string>** | Filter by actor UUID (the user or service that performed the action). Accepts up to 10 values. | (optional) defaults to undefined
 **actorEmails** | **Array<string>** | Filter by actor email address. Accepts up to 10 values. | (optional) defaults to undefined
 **targetTypes** | **Array<string>** | Filter by the type of resource the action was performed on (e.g. notification, segment, journey). Accepts up to 10 values. | (optional) defaults to undefined
 **targetIds** | **Array<string>** | Filter by the UUID of the resource the action was performed on. Accepts up to 10 values. | (optional) defaults to undefined
 **ipAddresses** | **Array<string>** | Filter by the IP address the action originated from. Accepts up to 10 values. | (optional) defaults to undefined

### Return type

**ListAuditLogsSuccessResponse**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **pauseOrResumeInAppMessage**
> InAppMessageStatusResponse pauseOrResumeInAppMessage(appId, inAppMessageId, setInAppMessageEnabledRequest)

Pause or resume delivery of an in-app message without changing its content. A paused in-app message is not shown to anyone.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the in-app message to pause or resume.
const inAppMessageId: string = "YOUR_IN_APP_MESSAGE_ID";
// SetInAppMessageEnabledRequest
const setInAppMessageEnabledRequest: Onesignal.SetInAppMessageEnabledRequest = {
    enabled: true,
  };

try {
  const response = await apiInstance.pauseOrResumeInAppMessage(appId, inAppMessageId, setInAppMessageEnabledRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("pauseOrResumeInAppMessage failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **inAppMessageId** | [**string**] | UUID of the in-app message to pause or resume. | defaults to undefined
 **setInAppMessageEnabledRequest** | **SetInAppMessageEnabledRequest** |  |

### Return type

**InAppMessageStatusResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **rotateApiKey**
> CreateApiKeyResponse rotateApiKey(appId, tokenId)

Rotate a Rich Authentication Token (App API Key) for a OneSignal app. Rotating a key revokes the current token and generates a new one under the same configuration—ideal when a token is lost or compromised but you don’t want to recreate and reconfigure it from scratch.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const tokenId: string = "0aa1b2c3-d4e5-46f7-8899-aabbccddeeff";

try {
  const response = await apiInstance.rotateApiKey(appId, tokenId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("rotateApiKey failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **tokenId** | [**string**] |  | defaults to undefined

### Return type

**CreateApiKeyResponse**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **startLiveActivity**
> StartLiveActivitySuccessResponse startLiveActivity(appId, activityType, startLiveActivityRequest)

Remotely start a Live Activity on iOS devices via OneSignal’s REST API.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | The name of the Live Activity defined in your app. This should match the attributes struct used in your app\'s Live Activity implementation.
const activityType: string = "order_status";
// StartLiveActivityRequest
const startLiveActivityRequest: Onesignal.StartLiveActivityRequest = {
    name: "YOUR_NAME",
    event: "start",
    activity_id: "YOUR_ACTIVITY_ID",
    event_attributes: {},
    event_updates: {},
    contents: {},
    headings: {},
  };

try {
  const response = await apiInstance.startLiveActivity(appId, activityType, startLiveActivityRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("startLiveActivity failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **activityType** | [**string**] | The name of the Live Activity defined in your app. This should match the attributes struct used in your app\&#39;s Live Activity implementation. | defaults to undefined
 **startLiveActivityRequest** | **StartLiveActivityRequest** |  |

### Return type

**StartLiveActivitySuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **transferSubscription**
> UserIdentityBody transferSubscription(appId, subscriptionId, transferSubscriptionRequestBody)

Transfers this Subscription to the User identified by the identity in the payload.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const subscriptionId: string = "7e4c5b9a-1f60-4d07-9b1a-2e8c8d2cae51";
// TransferSubscriptionRequestBody
const transferSubscriptionRequestBody: Onesignal.TransferSubscriptionRequestBody = {};

try {
  const response = await apiInstance.transferSubscription(appId, subscriptionId, transferSubscriptionRequestBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("transferSubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **subscriptionId** | [**string**] |  | defaults to undefined
 **transferSubscriptionRequestBody** | **TransferSubscriptionRequestBody** |  |

### Return type

**UserIdentityBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **unsubscribeEmailWithToken**
> GenericSuccessBoolResponse unsubscribeEmailWithToken(appId, notificationId, token)

Unsubscribe an email with a token when using your own custom email unsubscribe landing page

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | The id of the message found in the creation notification POST response, View Notifications GET response, or URL within the Message Report.
const notificationId: string = "b3a0c8bd-3a4c-4b22-9a73-3f1a8c2d1b88";
// string | The unsubscribe token that is generated via liquid syntax in {{subscription.unsubscribe_token}} when personalizing an email.
const token: string = "YOUR_TOKEN_ID";

try {
  const response = await apiInstance.unsubscribeEmailWithToken(appId, notificationId, token);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("unsubscribeEmailWithToken failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **notificationId** | [**string**] | The id of the message found in the creation notification POST response, View Notifications GET response, or URL within the Message Report. | defaults to undefined
 **token** | [**string**] | The unsubscribe token that is generated via liquid syntax in {{subscription.unsubscribe_token}} when personalizing an email. | defaults to undefined

### Return type

**GenericSuccessBoolResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateApiKey**
> object updateApiKey(appId, tokenId, updateApiKeyRequest)

Update a Rich Authentication Token (App API Key) for a OneSignal app.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const tokenId: string = "0aa1b2c3-d4e5-46f7-8899-aabbccddeeff";
// UpdateApiKeyRequest
const updateApiKeyRequest: Onesignal.UpdateApiKeyRequest = {};

try {
  const response = await apiInstance.updateApiKey(appId, tokenId, updateApiKeyRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateApiKey failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **tokenId** | [**string**] |  | defaults to undefined
 **updateApiKeyRequest** | **UpdateApiKeyRequest** |  |

### Return type

**object**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateApp**
> App updateApp(appId, app)

Updates the name or configuration settings of an existing OneSignal app

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | An app id
const appId: string = "YOUR_APP_ID";
// App
const app: Onesignal.App = {};

try {
  const response = await apiInstance.updateApp(appId, app);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateApp failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | An app id | defaults to undefined
 **app** | **App** |  |

### Return type

**App**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateInAppMessage**
> InAppMessageIdResponse updateInAppMessage(appId, inAppMessageId, updateInAppMessageRequest)

Replace a custom HTML in-app message\'s definition. An update replaces the whole in-app message and is not a patch: `html`, `start_time`, `end_time`, and `triggers` are required on every request. Read the in-app message with View in-app message first and send the stored values back for anything you are not changing.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the in-app message to update.
const inAppMessageId: string = "YOUR_IN_APP_MESSAGE_ID";
// UpdateInAppMessageRequest
const updateInAppMessageRequest: Onesignal.UpdateInAppMessageRequest = {
    is_draft: true,
    in_app_message: {
      name: "YOUR_IN_APP_MESSAGE_NAME",
      display_duration: 0,
      html: "YOUR_HTML",
      start_time: "YOUR_START_TIME",
      end_time: "YOUR_END_TIME",
      triggers: [
        {
          conditions: [
            {
              kind: "custom",
              operator: "greater",
            },
          ],
        },
      ],
    },
  };

try {
  const response = await apiInstance.updateInAppMessage(appId, inAppMessageId, updateInAppMessageRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateInAppMessage failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **inAppMessageId** | [**string**] | UUID of the in-app message to update. | defaults to undefined
 **updateInAppMessageRequest** | **UpdateInAppMessageRequest** |  |

### Return type

**InAppMessageIdResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**422** | Unprocessable Entity |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateJourney**
> Journey updateJourney(appId, journeyId, updateJourneyRequest)

The Journeys API is in beta. Endpoints and response fields can still change. Apply a partial update to a journey using JSON Merge Patch (RFC 7396). Send only the fields you want to change; omitted fields are left unchanged. A null value clears a nullable field, and arrays such as nodes are replaced wholesale. Set state to active to activate a draft journey.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey to update.
const journeyId: string = "YOUR_JOURNEY_ID";
// UpdateJourneyRequest
const updateJourneyRequest: Onesignal.UpdateJourneyRequest = {};

try {
  const response = await apiInstance.updateJourney(appId, journeyId, updateJourneyRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateJourney failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey to update. | defaults to undefined
 **updateJourneyRequest** | **UpdateJourneyRequest** |  |

### Return type

**Journey**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**422** | Unprocessable Entity. Error codes include journey-too-deeply-nested, which means that the journey nests branching steps too deeply for the API to represent. Use the dashboard to view or edit the journey. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateJourneyNode**
> Journey updateJourneyNode(appId, journeyId, nodeId, updateJourneyNodeRequest)

The Journeys API is in beta. Endpoints and response fields can still change. Apply a partial update to a single node, located by its server-assigned id, using JSON Merge Patch (RFC 7396). Send only the node fields you want to change; the rest of the node and the rest of the journey graph are left untouched. Returns the full updated journey.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey that owns the node.
const journeyId: string = "YOUR_JOURNEY_ID";
// string | Server-assigned UUID of the node to update, from a prior View journey fetch.
const nodeId: string = "YOUR_NODE_ID";
// UpdateJourneyNodeRequest
const updateJourneyNodeRequest: Onesignal.UpdateJourneyNodeRequest = {};

try {
  const response = await apiInstance.updateJourneyNode(appId, journeyId, nodeId, updateJourneyNodeRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateJourneyNode failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey that owns the node. | defaults to undefined
 **nodeId** | [**string**] | Server-assigned UUID of the node to update, from a prior View journey fetch. | defaults to undefined
 **updateJourneyNodeRequest** | **UpdateJourneyNodeRequest** |  |

### Return type

**Journey**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**422** | Unprocessable Entity. Error codes include journey-too-deeply-nested, which means that the journey nests branching steps too deeply for the API to represent. Use the dashboard to view or edit the journey. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateLiveActivity**
> UpdateLiveActivitySuccessResponse updateLiveActivity(appId, activityId, updateLiveActivityRequest)

Updates a specified live activity.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | Live Activity record ID
const activityId: string = "12345";
// UpdateLiveActivityRequest
const updateLiveActivityRequest: Onesignal.UpdateLiveActivityRequest = {
    name: "YOUR_NAME",
    event: "update",
    event_updates: {},
  };

try {
  const response = await apiInstance.updateLiveActivity(appId, activityId, updateLiveActivityRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateLiveActivity failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **activityId** | [**string**] | Live Activity record ID | defaults to undefined
 **updateLiveActivityRequest** | **UpdateLiveActivityRequest** |  |

### Return type

**UpdateLiveActivitySuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateSegment**
> UpdateSegmentSuccessResponse updateSegment(appId, segmentId, updateSegmentRequest)

Update an existing segment\'s name and/or filters. The name parameter is always required. When filters are provided, all existing filters are replaced with the new ones.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | The OneSignal App ID for your app.  Available in Keys & IDs.
const appId: string = "YOUR_APP_ID";
// string | The segment\'s unique identifier. In the dashboard, go to Audience > Segments, open the segment\'s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\'s URL in the dashboard.
const segmentId: string = "d6c5a3e1-9f17-44a1-9d10-7c0e4a2b1c8e";
// UpdateSegmentRequest (optional)
const updateSegmentRequest: Onesignal.UpdateSegmentRequest = {
    name: "YOUR_NAME",
  };

try {
  const response = await apiInstance.updateSegment(appId, segmentId, updateSegmentRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateSegment failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | The OneSignal App ID for your app.  Available in Keys &amp; IDs. | defaults to undefined
 **segmentId** | [**string**] | The segment\&#39;s unique identifier. In the dashboard, go to Audience &gt; Segments, open the segment\&#39;s options menu, and select Copy segment ID. You can also get it from the View Segments API or the segment\&#39;s URL in the dashboard. | defaults to undefined
 **updateSegmentRequest** | **UpdateSegmentRequest** |  |

### Return type

**UpdateSegmentSuccessResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateSubscription**
> void updateSubscription(appId, subscriptionId, subscriptionBody)

Updates an existing Subscription’s properties.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const subscriptionId: string = "7e4c5b9a-1f60-4d07-9b1a-2e8c8d2cae51";
// SubscriptionBody
const subscriptionBody: Onesignal.SubscriptionBody = {};

try {
  const response = await apiInstance.updateSubscription(appId, subscriptionId, subscriptionBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateSubscription failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **subscriptionId** | [**string**] |  | defaults to undefined
 **subscriptionBody** | **SubscriptionBody** |  |

### Return type

**void**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateSubscriptionByToken**
> object updateSubscriptionByToken(appId, tokenType, token, subscriptionBody)

Update properties on an existing OneSignal subscription using its token.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | The type of token to use when looking up the subscription. See Subscription Types.
const tokenType: string = "Email";
// string | The value of the token to lookup by (e.g., email address, phone number).
const token: string = "user@example.com";
// SubscriptionBody
const subscriptionBody: Onesignal.SubscriptionBody = {};

try {
  const response = await apiInstance.updateSubscriptionByToken(appId, tokenType, token, subscriptionBody);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateSubscriptionByToken failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **tokenType** | [**string**] | The type of token to use when looking up the subscription. See Subscription Types. | defaults to undefined
 **token** | [**string**] | The value of the token to lookup by (e.g., email address, phone number). | defaults to undefined
 **subscriptionBody** | **SubscriptionBody** |  |

### Return type

**object**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | ACCEPTED |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateTemplate**
> TemplateResource updateTemplate(templateId, appId, updateTemplateRequest)

Update an existing template.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const templateId: string = "e4d3c2b1-a09f-4f1e-8d7c-6b5a4f3e2d1c";
// string
const appId: string = "YOUR_APP_ID";
// UpdateTemplateRequest
const updateTemplateRequest: Onesignal.UpdateTemplateRequest = {};

try {
  const response = await apiInstance.updateTemplate(templateId, appId, updateTemplateRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateTemplate failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] |  | defaults to undefined
 **appId** | [**string**] |  | defaults to undefined
 **updateTemplateRequest** | **UpdateTemplateRequest** |  |

### Return type

**TemplateResource**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **updateUser**
> PropertiesBody updateUser(appId, aliasLabel, aliasId, updateUserRequest)

Updates an existing User’s properties.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";
// string
const aliasLabel: string = "external_id";
// string
const aliasId: string = "YOUR_USER_EXTERNAL_ID";
// UpdateUserRequest
const updateUserRequest: Onesignal.UpdateUserRequest = {};

try {
  const response = await apiInstance.updateUser(appId, aliasLabel, aliasId, updateUserRequest);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("updateUser failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined
 **aliasLabel** | [**string**] |  | defaults to undefined
 **aliasId** | [**string**] |  | defaults to undefined
 **updateUserRequest** | **UpdateUserRequest** |  |

### Return type

**PropertiesBody**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | ACCEPTED |  -  |
**400** | Bad Request |  -  |
**409** | Conflict |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewApiKeys**
> ApiKeyTokensListResponse viewApiKeys(appId)

View the details of all of your current app API keys (Rich Authentication Token) for a single OneSignal app.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    organizationApiKey: 'YOUR_ORGANIZATION_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.viewApiKeys(appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewApiKeys failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] |  | defaults to undefined

### Return type

**ApiKeyTokensListResponse**

### Authorization

[organization_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewInAppMessage**
> InAppMessageDetailResponse viewInAppMessage(appId, inAppMessageId)

Retrieve a single in-app message by its UUID, including its HTML, schedule, audience, triggers, and redisplay settings.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the in-app message to retrieve.
const inAppMessageId: string = "YOUR_IN_APP_MESSAGE_ID";

try {
  const response = await apiInstance.viewInAppMessage(appId, inAppMessageId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewInAppMessage failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **inAppMessageId** | [**string**] | UUID of the in-app message to retrieve. | defaults to undefined

### Return type

**InAppMessageDetailResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewInAppMessageStats**
> InAppMessageStatsResponse viewInAppMessageStats(appId, inAppMessageId, groupBy, clickType, pageNames, elementNames, showDeletedPages, showDeletedElements)

Retrieve all-time impression and click totals for an in-app message. Without `group_by` the response is one row for the whole in-app message. With `group_by` it is one row per page, per clickable element, or per combination of the two.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the in-app message to retrieve stats for.
const inAppMessageId: string = "YOUR_IN_APP_MESSAGE_ID";
// Array<'page_name' | 'element_name'> | Dimensions each row is grouped by: `page_name`, `element_name`, or both, comma-separated. Omit for a single row of totals for the whole in-app message. (optional)
const groupBy: Array<'page_name' | 'element_name'> = [
    "page_name",
  ];
// 'all' | 'first' | Which clicks the `clicks` field counts. `all` counts every click. `first` counts only the first click a user makes on the in-app message. Later clicks on any element are not counted. (optional)
const clickType: 'all' | 'first' = "all";
// Array<string> | Only include these pages, comma-separated. Requires `page_name` in `group_by`. (optional)
const pageNames: Onesignal.Array<string> = [
    "YOUR_PAGE_NAMES",
  ];
// Array<string> | Only include these clickable elements, comma-separated. For custom HTML in-app messages, element names are the `data-onesignal-unique-label` values. Requires `element_name` in `group_by`. (optional)
const elementNames: Onesignal.Array<string> = [
    "YOUR_ELEMENT_NAMES",
  ];
// boolean | Include pages that have been removed from the in-app message. No effect without `group_by`. (optional)
const showDeletedPages: boolean = false;
// boolean | Include clickable elements that have been removed from the in-app message. No effect without `group_by`. (optional)
const showDeletedElements: boolean = false;

try {
  const response = await apiInstance.viewInAppMessageStats(appId, inAppMessageId, groupBy, clickType, pageNames, elementNames, showDeletedPages, showDeletedElements);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewInAppMessageStats failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **inAppMessageId** | [**string**] | UUID of the in-app message to retrieve stats for. | defaults to undefined
 **groupBy** | **Array<&#39;page_name&#39; &#124; &#39;element_name&#39;>** | Dimensions each row is grouped by: &#x60;page_name&#x60;, &#x60;element_name&#x60;, or both, comma-separated. Omit for a single row of totals for the whole in-app message. | (optional) defaults to undefined
 **clickType** | [**&#39;all&#39; | &#39;first&#39;**]**Array<&#39;all&#39; &#124; &#39;first&#39;>** | Which clicks the &#x60;clicks&#x60; field counts. &#x60;all&#x60; counts every click. &#x60;first&#x60; counts only the first click a user makes on the in-app message. Later clicks on any element are not counted. | (optional) defaults to 'all'
 **pageNames** | **Array<string>** | Only include these pages, comma-separated. Requires &#x60;page_name&#x60; in &#x60;group_by&#x60;. | (optional) defaults to undefined
 **elementNames** | **Array<string>** | Only include these clickable elements, comma-separated. For custom HTML in-app messages, element names are the &#x60;data-onesignal-unique-label&#x60; values. Requires &#x60;element_name&#x60; in &#x60;group_by&#x60;. | (optional) defaults to undefined
 **showDeletedPages** | [**boolean**] | Include pages that have been removed from the in-app message. No effect without &#x60;group_by&#x60;. | (optional) defaults to false
 **showDeletedElements** | [**boolean**] | Include clickable elements that have been removed from the in-app message. No effect without &#x60;group_by&#x60;. | (optional) defaults to false

### Return type

**InAppMessageStatsResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewInAppMessages**
> InAppMessageListResponse viewInAppMessages(appId, limit, offset)

Retrieve a paginated list of the in-app messages in an app, newest first. Each in-app message is returned in a summary representation; use View in-app message for the HTML, targeting, and triggers.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// number | In-app messages per page, up to `20`. A larger value returns `20`. A value below `1` also returns `20`. (optional)
const limit: number = 20;
// number | Number of in-app messages to skip. (optional)
const offset: number = 0;

try {
  const response = await apiInstance.viewInAppMessages(appId, limit, offset);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewInAppMessages failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **limit** | [**number**] | In-app messages per page, up to &#x60;20&#x60;. A larger value returns &#x60;20&#x60;. A value below &#x60;1&#x60; also returns &#x60;20&#x60;. | (optional) defaults to 20
 **offset** | [**number**] | Number of in-app messages to skip. | (optional) defaults to 0

### Return type

**InAppMessageListResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewJourney**
> Journey viewJourney(appId, journeyId)

The Journeys API is in beta. Endpoints and response fields can still change. Retrieve the full configuration of a single journey by its UUID, including its audience and node graph.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey to retrieve.
const journeyId: string = "YOUR_JOURNEY_ID";

try {
  const response = await apiInstance.viewJourney(appId, journeyId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewJourney failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey to retrieve. | defaults to undefined

### Return type

**Journey**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity. The error code journey-too-deeply-nested means that the journey nests branching steps too deeply for the API to represent. Use the dashboard to view or edit the journey. |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewJourneyStats**
> JourneyStats viewJourneyStats(appId, journeyId)

The Journeys API is in beta. Endpoints and response fields can still change. Retrieve performance stats for a single journey: journey-level entry and exit counts, per-node counts keyed by node id, per-branch counts keyed by branch id, and channel delivery stats for message-sending nodes. The response carries no definition detail, so join it by id against the journey from View journey.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | UUID of the journey to retrieve stats for.
const journeyId: string = "YOUR_JOURNEY_ID";

try {
  const response = await apiInstance.viewJourneyStats(appId, journeyId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewJourneyStats failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **journeyId** | [**string**] | UUID of the journey to retrieve stats for. | defaults to undefined

### Return type

**JourneyStats**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**404** | Not Found |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewJourneys**
> JourneyListResponse viewJourneys(appId, cursor, limit)

The Journeys API is in beta. Endpoints and response fields can still change. Retrieve a paginated list of journeys for an app. Returns a summary representation of each journey; use View journey for the full configuration. Uses forward-only cursor-based pagination.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// string | Opaque pagination token from a previous response\'s next_cursor. Omit for the first page. (optional)
const cursor: string = "YOUR_NEXT_CURSOR";
// number | Maximum journeys to return per page. Minimum 1, maximum 50. (optional)
const limit: number = 50;

try {
  const response = await apiInstance.viewJourneys(appId, cursor, limit);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewJourneys failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **cursor** | [**string**] | Opaque pagination token from a previous response\&#39;s next_cursor. Omit for the first page. | (optional) defaults to undefined
 **limit** | [**number**] | Maximum journeys to return per page. Minimum 1, maximum 50. | (optional) defaults to 50

### Return type

**JourneyListResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewTemplate**
> TemplateResource viewTemplate(templateId, appId)

Fetch a single template by id.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string
const templateId: string = "e4d3c2b1-a09f-4f1e-8d7c-6b5a4f3e2d1c";
// string
const appId: string = "YOUR_APP_ID";

try {
  const response = await apiInstance.viewTemplate(templateId, appId);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewTemplate failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] |  | defaults to undefined
 **appId** | [**string**] |  | defaults to undefined

### Return type

**TemplateResource**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)

# **viewTemplates**
> TemplatesListResponse viewTemplates(appId, limit, offset, channel, name)

List templates for an app.

### Example


```typescript
import Onesignal from '@onesignal/node-onesignal';

const configuration = Onesignal.createConfiguration({
    restApiKey: 'YOUR_REST_API_KEY',
});
const apiInstance = new Onesignal.DefaultApi(configuration);

// string | Your OneSignal App ID in UUID v4 format.
const appId: string = "YOUR_APP_ID";
// number | Maximum number of templates. Default and max is 50. (optional)
const limit: number = 10;
// number | Pagination offset. (optional)
const offset: number = 0;
// 'push' | 'email' | 'sms' | Filter by delivery channel. (optional)
const channel: 'push' | 'email' | 'sms' = "push";
// string | Return only templates whose name contains this text, ignoring case. (optional)
const name: string = "Welcome";

try {
  const response = await apiInstance.viewTemplates(appId, limit, offset, channel, name);
  console.log(response);
} catch (e) {
  if (e instanceof Onesignal.ApiException) {
    // `e.errorMessages` flattens any error-envelope shape to a `string[]`;
    // the raw parsed body remains on `e.body`.
    console.error("viewTemplates failed: HTTP " + e.code, e.errorMessages);
  } else {
    throw e;
  }
}
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appId** | [**string**] | Your OneSignal App ID in UUID v4 format. | defaults to undefined
 **limit** | [**number**] | Maximum number of templates. Default and max is 50. | (optional) defaults to 50
 **offset** | [**number**] | Pagination offset. | (optional) defaults to 0
 **channel** | [**&#39;push&#39; | &#39;email&#39; | &#39;sms&#39;**]**Array<&#39;push&#39; &#124; &#39;email&#39; &#124; &#39;sms&#39;>** | Filter by delivery channel. | (optional) defaults to undefined
 **name** | [**string**] | Return only templates whose name contains this text, ignoring case. | (optional) defaults to undefined

### Return type

**TemplatesListResponse**

### Authorization

[rest_api_key](https://github.com/OneSignal/node-onesignal#configuration)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**429** | Rate Limit Exceeded |  -  |
**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](https://github.com/OneSignal/node-onesignal#full-api-reference) [[Back to README]](https://github.com/OneSignal/node-onesignal)


