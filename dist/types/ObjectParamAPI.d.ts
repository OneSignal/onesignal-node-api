import { Configuration } from '../configuration';
import { ApiKeyTokensListResponse } from '../models/ApiKeyTokensListResponse';
import { App } from '../models/App';
import { CopyTemplateRequest } from '../models/CopyTemplateRequest';
import { CreateApiKeyRequest } from '../models/CreateApiKeyRequest';
import { CreateApiKeyResponse } from '../models/CreateApiKeyResponse';
import { CreateInAppMessageRequest } from '../models/CreateInAppMessageRequest';
import { CreateJourneyRequest } from '../models/CreateJourneyRequest';
import { CreateNotificationSuccessResponse } from '../models/CreateNotificationSuccessResponse';
import { CreateSegmentSuccessResponse } from '../models/CreateSegmentSuccessResponse';
import { CreateTemplateRequest } from '../models/CreateTemplateRequest';
import { CustomEventsRequest } from '../models/CustomEventsRequest';
import { DuplicateJourneyRequest } from '../models/DuplicateJourneyRequest';
import { EmailProviderMetricsResponse } from '../models/EmailProviderMetricsResponse';
import { EmailProviderMetricsTimeseriesResponse } from '../models/EmailProviderMetricsTimeseriesResponse';
import { EmailReputationResponse } from '../models/EmailReputationResponse';
import { EstimateNotificationRecipientsRequest } from '../models/EstimateNotificationRecipientsRequest';
import { EstimateNotificationRecipientsSuccessResponse } from '../models/EstimateNotificationRecipientsSuccessResponse';
import { ExportEventsSuccessResponse } from '../models/ExportEventsSuccessResponse';
import { ExportSubscriptionsRequestBody } from '../models/ExportSubscriptionsRequestBody';
import { ExportSubscriptionsSuccessResponse } from '../models/ExportSubscriptionsSuccessResponse';
import { GenericSuccessBoolResponse } from '../models/GenericSuccessBoolResponse';
import { GetNotificationHistoryRequestBody } from '../models/GetNotificationHistoryRequestBody';
import { GetSegmentSuccessResponse } from '../models/GetSegmentSuccessResponse';
import { GetSegmentsSuccessResponse } from '../models/GetSegmentsSuccessResponse';
import { InAppMessageDeleteResponse } from '../models/InAppMessageDeleteResponse';
import { InAppMessageDetailResponse } from '../models/InAppMessageDetailResponse';
import { InAppMessageIdResponse } from '../models/InAppMessageIdResponse';
import { InAppMessageListResponse } from '../models/InAppMessageListResponse';
import { InAppMessageStatsResponse } from '../models/InAppMessageStatsResponse';
import { InAppMessageStatusResponse } from '../models/InAppMessageStatusResponse';
import { Journey } from '../models/Journey';
import { JourneyListResponse } from '../models/JourneyListResponse';
import { JourneySchemaResponse } from '../models/JourneySchemaResponse';
import { JourneyStats } from '../models/JourneyStats';
import { ListAuditLogsSuccessResponse } from '../models/ListAuditLogsSuccessResponse';
import { Notification } from '../models/Notification';
import { NotificationHistorySuccessResponse } from '../models/NotificationHistorySuccessResponse';
import { NotificationSlice } from '../models/NotificationSlice';
import { NotificationWithMeta } from '../models/NotificationWithMeta';
import { OutcomesData } from '../models/OutcomesData';
import { PropertiesBody } from '../models/PropertiesBody';
import { Segment } from '../models/Segment';
import { SetInAppMessageEnabledRequest } from '../models/SetInAppMessageEnabledRequest';
import { StartLiveActivityRequest } from '../models/StartLiveActivityRequest';
import { StartLiveActivitySuccessResponse } from '../models/StartLiveActivitySuccessResponse';
import { SubscriptionBody } from '../models/SubscriptionBody';
import { TemplateResource } from '../models/TemplateResource';
import { TemplatesListResponse } from '../models/TemplatesListResponse';
import { TransferSubscriptionRequestBody } from '../models/TransferSubscriptionRequestBody';
import { UpdateApiKeyRequest } from '../models/UpdateApiKeyRequest';
import { UpdateInAppMessageRequest } from '../models/UpdateInAppMessageRequest';
import { UpdateJourneyNodeRequest } from '../models/UpdateJourneyNodeRequest';
import { UpdateJourneyRequest } from '../models/UpdateJourneyRequest';
import { UpdateLiveActivityRequest } from '../models/UpdateLiveActivityRequest';
import { UpdateLiveActivitySuccessResponse } from '../models/UpdateLiveActivitySuccessResponse';
import { UpdateSegmentRequest } from '../models/UpdateSegmentRequest';
import { UpdateSegmentSuccessResponse } from '../models/UpdateSegmentSuccessResponse';
import { UpdateTemplateRequest } from '../models/UpdateTemplateRequest';
import { UpdateUserRequest } from '../models/UpdateUserRequest';
import { User } from '../models/User';
import { UserIdentityBody } from '../models/UserIdentityBody';
import { DefaultApiRequestFactory, DefaultApiResponseProcessor } from "../apis/DefaultApi";
export interface DefaultApiCancelNotificationRequest {
    appId: string;
    notificationId: string;
}
export interface DefaultApiCopyTemplateToAppRequest {
    templateId: string;
    appId: string;
    copyTemplateRequest: CopyTemplateRequest;
}
export interface DefaultApiCreateAliasRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
    userIdentityBody: UserIdentityBody;
}
export interface DefaultApiCreateAliasBySubscriptionRequest {
    appId: string;
    subscriptionId: string;
    userIdentityBody: UserIdentityBody;
}
export interface DefaultApiCreateApiKeyRequest {
    appId: string;
    createApiKeyRequest: CreateApiKeyRequest;
}
export interface DefaultApiCreateAppRequest {
    app: App;
}
export interface DefaultApiCreateCustomEventsRequest {
    appId: string;
    customEventsRequest: CustomEventsRequest;
}
export interface DefaultApiCreateInAppMessageRequest {
    appId: string;
    createInAppMessageRequest: CreateInAppMessageRequest;
}
export interface DefaultApiCreateJourneyRequest {
    appId: string;
    createJourneyRequest: CreateJourneyRequest;
}
export interface DefaultApiCreateNotificationRequest {
    notification: Notification;
}
export interface DefaultApiCreateSegmentRequest {
    appId: string;
    segment?: Segment;
}
export interface DefaultApiCreateSubscriptionRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
    subscriptionBody: SubscriptionBody;
}
export interface DefaultApiCreateTemplateRequest {
    createTemplateRequest: CreateTemplateRequest;
}
export interface DefaultApiCreateUserRequest {
    appId: string;
    user: User;
}
export interface DefaultApiDeleteAliasRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
    aliasLabelToDelete: string;
}
export interface DefaultApiDeleteApiKeyRequest {
    appId: string;
    tokenId: string;
}
export interface DefaultApiDeleteInAppMessageRequest {
    appId: string;
    inAppMessageId: string;
}
export interface DefaultApiDeleteJourneyRequest {
    appId: string;
    journeyId: string;
}
export interface DefaultApiDeleteSegmentRequest {
    appId: string;
    segmentId: string;
}
export interface DefaultApiDeleteSubscriptionRequest {
    appId: string;
    subscriptionId: string;
}
export interface DefaultApiDeleteTemplateRequest {
    templateId: string;
    appId: string;
}
export interface DefaultApiDeleteUserRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
}
export interface DefaultApiDuplicateJourneyRequest {
    appId: string;
    journeyId: string;
    duplicateJourneyRequest?: DuplicateJourneyRequest;
}
export interface DefaultApiEstimateNotificationRecipientsRequest {
    estimateNotificationRecipientsRequest: EstimateNotificationRecipientsRequest;
}
export interface DefaultApiExportEventsRequest {
    notificationId: string;
    appId: string;
}
export interface DefaultApiExportSubscriptionsRequest {
    appId: string;
    exportSubscriptionsRequestBody?: ExportSubscriptionsRequestBody;
}
export interface DefaultApiGetAliasesRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
}
export interface DefaultApiGetAliasesBySubscriptionRequest {
    appId: string;
    subscriptionId: string;
}
export interface DefaultApiGetAppRequest {
    appId: string;
}
export interface DefaultApiGetAppsRequest {
}
export interface DefaultApiGetEmailProviderMetricsRequest {
    appId: string;
    domain: string;
    start: string;
    end: string;
}
export interface DefaultApiGetEmailProviderMetricsTimeseriesRequest {
    appId: string;
    domain: string;
    start: string;
    end: string;
    granularity: 'hourly' | 'daily' | 'monthly';
    providers?: Array<string>;
}
export interface DefaultApiGetEmailReputationRequest {
    appId: string;
}
export interface DefaultApiGetJourneySchemaRequest {
    operation: 'create' | 'duplicate' | 'update' | 'update_node';
}
export interface DefaultApiGetNotificationRequest {
    appId: string;
    notificationId: string;
}
export interface DefaultApiGetNotificationHistoryRequest {
    notificationId: string;
    getNotificationHistoryRequestBody: GetNotificationHistoryRequestBody;
}
export interface DefaultApiGetNotificationsRequest {
    appId: string;
    limit?: number;
    offset?: number;
    kind?: 0 | 1 | 3;
    timeOffset?: string;
}
export interface DefaultApiGetOutcomesRequest {
    appId: string;
    outcomeNames: string;
    outcomeNames2?: string;
    outcomeTimeRange?: string;
    outcomePlatforms?: string;
    outcomeAttribution?: string;
}
export interface DefaultApiGetSegmentRequest {
    appId: string;
    segmentId: string;
    includeSegmentDetail?: boolean;
}
export interface DefaultApiGetSegmentsRequest {
    appId: string;
    offset?: number;
    limit?: number;
}
export interface DefaultApiGetUserRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
}
export interface DefaultApiListAuditLogsRequest {
    organizationId: string;
    startTime?: string;
    endTime?: string;
    cursor?: string;
    limit?: number;
    appIds?: Array<string>;
    actions?: Array<string>;
    actorIds?: Array<string>;
    actorEmails?: Array<string>;
    targetTypes?: Array<string>;
    targetIds?: Array<string>;
    ipAddresses?: Array<string>;
}
export interface DefaultApiPauseOrResumeInAppMessageRequest {
    appId: string;
    inAppMessageId: string;
    setInAppMessageEnabledRequest: SetInAppMessageEnabledRequest;
}
export interface DefaultApiRotateApiKeyRequest {
    appId: string;
    tokenId: string;
}
export interface DefaultApiStartLiveActivityRequest {
    appId: string;
    activityType: string;
    startLiveActivityRequest: StartLiveActivityRequest;
}
export interface DefaultApiTransferSubscriptionRequest {
    appId: string;
    subscriptionId: string;
    transferSubscriptionRequestBody: TransferSubscriptionRequestBody;
}
export interface DefaultApiUnsubscribeEmailWithTokenRequest {
    appId: string;
    notificationId: string;
    token: string;
}
export interface DefaultApiUpdateApiKeyRequest {
    appId: string;
    tokenId: string;
    updateApiKeyRequest: UpdateApiKeyRequest;
}
export interface DefaultApiUpdateAppRequest {
    appId: string;
    app: App;
}
export interface DefaultApiUpdateInAppMessageRequest {
    appId: string;
    inAppMessageId: string;
    updateInAppMessageRequest: UpdateInAppMessageRequest;
}
export interface DefaultApiUpdateJourneyRequest {
    appId: string;
    journeyId: string;
    updateJourneyRequest: UpdateJourneyRequest;
}
export interface DefaultApiUpdateJourneyNodeRequest {
    appId: string;
    journeyId: string;
    nodeId: string;
    updateJourneyNodeRequest: UpdateJourneyNodeRequest;
}
export interface DefaultApiUpdateLiveActivityRequest {
    appId: string;
    activityId: string;
    updateLiveActivityRequest: UpdateLiveActivityRequest;
}
export interface DefaultApiUpdateSegmentRequest {
    appId: string;
    segmentId: string;
    updateSegmentRequest?: UpdateSegmentRequest;
}
export interface DefaultApiUpdateSubscriptionRequest {
    appId: string;
    subscriptionId: string;
    subscriptionBody: SubscriptionBody;
}
export interface DefaultApiUpdateSubscriptionByTokenRequest {
    appId: string;
    tokenType: string;
    token: string;
    subscriptionBody: SubscriptionBody;
}
export interface DefaultApiUpdateTemplateRequest {
    templateId: string;
    appId: string;
    updateTemplateRequest: UpdateTemplateRequest;
}
export interface DefaultApiUpdateUserRequest {
    appId: string;
    aliasLabel: string;
    aliasId: string;
    updateUserRequest: UpdateUserRequest;
}
export interface DefaultApiViewApiKeysRequest {
    appId: string;
}
export interface DefaultApiViewInAppMessageRequest {
    appId: string;
    inAppMessageId: string;
}
export interface DefaultApiViewInAppMessageStatsRequest {
    appId: string;
    inAppMessageId: string;
    groupBy?: Array<'page_name' | 'element_name'>;
    clickType?: 'all' | 'first';
    pageNames?: Array<string>;
    elementNames?: Array<string>;
    showDeletedPages?: boolean;
    showDeletedElements?: boolean;
}
export interface DefaultApiViewInAppMessagesRequest {
    appId: string;
    limit?: number;
    offset?: number;
}
export interface DefaultApiViewJourneyRequest {
    appId: string;
    journeyId: string;
}
export interface DefaultApiViewJourneyStatsRequest {
    appId: string;
    journeyId: string;
}
export interface DefaultApiViewJourneysRequest {
    appId: string;
    cursor?: string;
    limit?: number;
}
export interface DefaultApiViewTemplateRequest {
    templateId: string;
    appId: string;
}
export interface DefaultApiViewTemplatesRequest {
    appId: string;
    limit?: number;
    offset?: number;
    channel?: 'push' | 'email' | 'sms';
    name?: string;
}
export declare class ObjectDefaultApi {
    private api;
    constructor(configuration: Configuration, requestFactory?: DefaultApiRequestFactory, responseProcessor?: DefaultApiResponseProcessor);
    cancelNotification(param: DefaultApiCancelNotificationRequest, options?: Configuration): Promise<GenericSuccessBoolResponse>;
    copyTemplateToApp(param: DefaultApiCopyTemplateToAppRequest, options?: Configuration): Promise<TemplateResource>;
    createAlias(param: DefaultApiCreateAliasRequest, options?: Configuration): Promise<UserIdentityBody>;
    createAliasBySubscription(param: DefaultApiCreateAliasBySubscriptionRequest, options?: Configuration): Promise<UserIdentityBody>;
    createApiKey(param: DefaultApiCreateApiKeyRequest, options?: Configuration): Promise<CreateApiKeyResponse>;
    createApp(param: DefaultApiCreateAppRequest, options?: Configuration): Promise<App>;
    createCustomEvents(param: DefaultApiCreateCustomEventsRequest, options?: Configuration): Promise<object>;
    createInAppMessage(param: DefaultApiCreateInAppMessageRequest, options?: Configuration): Promise<InAppMessageIdResponse>;
    createJourney(param: DefaultApiCreateJourneyRequest, options?: Configuration): Promise<Journey>;
    createNotification(param: DefaultApiCreateNotificationRequest, options?: Configuration): Promise<CreateNotificationSuccessResponse>;
    createSegment(param: DefaultApiCreateSegmentRequest, options?: Configuration): Promise<CreateSegmentSuccessResponse>;
    createSubscription(param: DefaultApiCreateSubscriptionRequest, options?: Configuration): Promise<SubscriptionBody>;
    createTemplate(param: DefaultApiCreateTemplateRequest, options?: Configuration): Promise<TemplateResource>;
    createUser(param: DefaultApiCreateUserRequest, options?: Configuration): Promise<User>;
    deleteAlias(param: DefaultApiDeleteAliasRequest, options?: Configuration): Promise<UserIdentityBody>;
    deleteApiKey(param: DefaultApiDeleteApiKeyRequest, options?: Configuration): Promise<object>;
    deleteInAppMessage(param: DefaultApiDeleteInAppMessageRequest, options?: Configuration): Promise<InAppMessageDeleteResponse>;
    deleteJourney(param: DefaultApiDeleteJourneyRequest, options?: Configuration): Promise<GenericSuccessBoolResponse>;
    deleteSegment(param: DefaultApiDeleteSegmentRequest, options?: Configuration): Promise<GenericSuccessBoolResponse>;
    deleteSubscription(param: DefaultApiDeleteSubscriptionRequest, options?: Configuration): Promise<void>;
    deleteTemplate(param: DefaultApiDeleteTemplateRequest, options?: Configuration): Promise<GenericSuccessBoolResponse>;
    deleteUser(param: DefaultApiDeleteUserRequest, options?: Configuration): Promise<void>;
    duplicateJourney(param: DefaultApiDuplicateJourneyRequest, options?: Configuration): Promise<Journey>;
    estimateNotificationRecipients(param: DefaultApiEstimateNotificationRecipientsRequest, options?: Configuration): Promise<EstimateNotificationRecipientsSuccessResponse>;
    exportEvents(param: DefaultApiExportEventsRequest, options?: Configuration): Promise<ExportEventsSuccessResponse>;
    exportSubscriptions(param: DefaultApiExportSubscriptionsRequest, options?: Configuration): Promise<ExportSubscriptionsSuccessResponse>;
    getAliases(param: DefaultApiGetAliasesRequest, options?: Configuration): Promise<UserIdentityBody>;
    getAliasesBySubscription(param: DefaultApiGetAliasesBySubscriptionRequest, options?: Configuration): Promise<UserIdentityBody>;
    getApp(param: DefaultApiGetAppRequest, options?: Configuration): Promise<App>;
    getApps(param?: DefaultApiGetAppsRequest, options?: Configuration): Promise<Array<App>>;
    getEmailProviderMetrics(param: DefaultApiGetEmailProviderMetricsRequest, options?: Configuration): Promise<EmailProviderMetricsResponse>;
    getEmailProviderMetricsTimeseries(param: DefaultApiGetEmailProviderMetricsTimeseriesRequest, options?: Configuration): Promise<EmailProviderMetricsTimeseriesResponse>;
    getEmailReputation(param: DefaultApiGetEmailReputationRequest, options?: Configuration): Promise<EmailReputationResponse>;
    getJourneySchema(param: DefaultApiGetJourneySchemaRequest, options?: Configuration): Promise<JourneySchemaResponse>;
    getNotification(param: DefaultApiGetNotificationRequest, options?: Configuration): Promise<NotificationWithMeta>;
    getNotificationHistory(param: DefaultApiGetNotificationHistoryRequest, options?: Configuration): Promise<NotificationHistorySuccessResponse>;
    getNotifications(param: DefaultApiGetNotificationsRequest, options?: Configuration): Promise<NotificationSlice>;
    getOutcomes(param: DefaultApiGetOutcomesRequest, options?: Configuration): Promise<OutcomesData>;
    getSegment(param: DefaultApiGetSegmentRequest, options?: Configuration): Promise<GetSegmentSuccessResponse>;
    getSegments(param: DefaultApiGetSegmentsRequest, options?: Configuration): Promise<GetSegmentsSuccessResponse>;
    getUser(param: DefaultApiGetUserRequest, options?: Configuration): Promise<User>;
    listAuditLogs(param: DefaultApiListAuditLogsRequest, options?: Configuration): Promise<ListAuditLogsSuccessResponse>;
    pauseOrResumeInAppMessage(param: DefaultApiPauseOrResumeInAppMessageRequest, options?: Configuration): Promise<InAppMessageStatusResponse>;
    rotateApiKey(param: DefaultApiRotateApiKeyRequest, options?: Configuration): Promise<CreateApiKeyResponse>;
    startLiveActivity(param: DefaultApiStartLiveActivityRequest, options?: Configuration): Promise<StartLiveActivitySuccessResponse>;
    transferSubscription(param: DefaultApiTransferSubscriptionRequest, options?: Configuration): Promise<UserIdentityBody>;
    unsubscribeEmailWithToken(param: DefaultApiUnsubscribeEmailWithTokenRequest, options?: Configuration): Promise<GenericSuccessBoolResponse>;
    updateApiKey(param: DefaultApiUpdateApiKeyRequest, options?: Configuration): Promise<object>;
    updateApp(param: DefaultApiUpdateAppRequest, options?: Configuration): Promise<App>;
    updateInAppMessage(param: DefaultApiUpdateInAppMessageRequest, options?: Configuration): Promise<InAppMessageIdResponse>;
    updateJourney(param: DefaultApiUpdateJourneyRequest, options?: Configuration): Promise<Journey>;
    updateJourneyNode(param: DefaultApiUpdateJourneyNodeRequest, options?: Configuration): Promise<Journey>;
    updateLiveActivity(param: DefaultApiUpdateLiveActivityRequest, options?: Configuration): Promise<UpdateLiveActivitySuccessResponse>;
    updateSegment(param: DefaultApiUpdateSegmentRequest, options?: Configuration): Promise<UpdateSegmentSuccessResponse>;
    updateSubscription(param: DefaultApiUpdateSubscriptionRequest, options?: Configuration): Promise<void>;
    updateSubscriptionByToken(param: DefaultApiUpdateSubscriptionByTokenRequest, options?: Configuration): Promise<object>;
    updateTemplate(param: DefaultApiUpdateTemplateRequest, options?: Configuration): Promise<TemplateResource>;
    updateUser(param: DefaultApiUpdateUserRequest, options?: Configuration): Promise<PropertiesBody>;
    viewApiKeys(param: DefaultApiViewApiKeysRequest, options?: Configuration): Promise<ApiKeyTokensListResponse>;
    viewInAppMessage(param: DefaultApiViewInAppMessageRequest, options?: Configuration): Promise<InAppMessageDetailResponse>;
    viewInAppMessageStats(param: DefaultApiViewInAppMessageStatsRequest, options?: Configuration): Promise<InAppMessageStatsResponse>;
    viewInAppMessages(param: DefaultApiViewInAppMessagesRequest, options?: Configuration): Promise<InAppMessageListResponse>;
    viewJourney(param: DefaultApiViewJourneyRequest, options?: Configuration): Promise<Journey>;
    viewJourneyStats(param: DefaultApiViewJourneyStatsRequest, options?: Configuration): Promise<JourneyStats>;
    viewJourneys(param: DefaultApiViewJourneysRequest, options?: Configuration): Promise<JourneyListResponse>;
    viewTemplate(param: DefaultApiViewTemplateRequest, options?: Configuration): Promise<TemplateResource>;
    viewTemplates(param: DefaultApiViewTemplatesRequest, options?: Configuration): Promise<TemplatesListResponse>;
}
