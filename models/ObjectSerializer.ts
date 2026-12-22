export * from './ApiKeyToken';
export * from './ApiKeyTokensListResponse';
export * from './App';
export * from './AuditLogActor';
export * from './AuditLogContext';
export * from './AuditLogEvent';
export * from './AuditLogTarget';
export * from './BasicNotification';
export * from './BasicNotificationAllOf';
export * from './BasicNotificationAllOfAndroidBackgroundLayout';
export * from './Button';
export * from './CopyTemplateRequest';
export * from './CreateApiKeyRequest';
export * from './CreateApiKeyResponse';
export * from './CreateInAppMessageInput';
export * from './CreateInAppMessageRequest';
export * from './CreateJourneyRequest';
export * from './CreateNotificationSuccessResponse';
export * from './CreateSegmentConflictResponse';
export * from './CreateSegmentSuccessResponse';
export * from './CreateTemplateRequest';
export * from './CreateUserConflictResponse';
export * from './CreateUserConflictResponseErrorsInner';
export * from './CreateUserConflictResponseErrorsItemsMeta';
export * from './CustomEvent';
export * from './CustomEventsRequest';
export * from './DeliveryData';
export * from './DuplicateJourneyOverrides';
export * from './DuplicateJourneyRequest';
export * from './EmailMetrics';
export * from './EmailProviderMetrics';
export * from './EmailProviderMetricsEvent';
export * from './EmailProviderMetricsResponse';
export * from './EmailProviderMetricsTimeseriesResponse';
export * from './EmailReputationResponse';
export * from './EmailReputationWindow';
export * from './EmailWarmUp';
export * from './EmailWarmUpRequest';
export * from './EmailWarmUpStage';
export * from './EstimateNotificationRecipientsRequest';
export * from './EstimateNotificationRecipientsRequestAllOf';
export * from './EstimateNotificationRecipientsSuccessResponse';
export * from './ExportEventsSuccessResponse';
export * from './ExportSubscriptionsFilter';
export * from './ExportSubscriptionsRequestBody';
export * from './ExportSubscriptionsSuccessResponse';
export * from './Filter';
export * from './FilterExpression';
export * from './GenericError';
export * from './GenericSuccessBoolResponse';
export * from './GetNotificationHistoryRequestBody';
export * from './GetSegmentSuccessResponse';
export * from './GetSegmentsSuccessResponse';
export * from './InAppMessageDeleteResponse';
export * from './InAppMessageDetail';
export * from './InAppMessageDetailResponse';
export * from './InAppMessageIdPayload';
export * from './InAppMessageIdResponse';
export * from './InAppMessageListItem';
export * from './InAppMessageListPayload';
export * from './InAppMessageListResponse';
export * from './InAppMessageStatsPayload';
export * from './InAppMessageStatsResponse';
export * from './InAppMessageStatsRow';
export * from './InAppMessageStatusPayload';
export * from './InAppMessageStatusResponse';
export * from './InAppMessageTriggerCondition';
export * from './InAppMessageTriggerSet';
export * from './Journey';
export * from './JourneyAudience';
export * from './JourneyBranch';
export * from './JourneyBranchStats';
export * from './JourneyCondition';
export * from './JourneyEarlyExit';
export * from './JourneyEarlyExitRules';
export * from './JourneyEarlyExitRulesOnEvent';
export * from './JourneyEarlyExitRulesOnSegment';
export * from './JourneyEventAttribute';
export * from './JourneyListAudience';
export * from './JourneyListItem';
export * from './JourneyListResponse';
export * from './JourneyMessageStats';
export * from './JourneyNode';
export * from './JourneyNodeStats';
export * from './JourneyReentryRules';
export * from './JourneySchedule';
export * from './JourneySchemaResponse';
export * from './JourneyStats';
export * from './JourneyTimePoint';
export * from './JourneyTimeWindow';
export * from './JourneyValidationError';
export * from './JourneyValidationErrorResponse';
export * from './JourneyWaitUntilExpiration';
export * from './LanguageStringMap';
export * from './ListAuditLogsSuccessResponse';
export * from './Notification';
export * from './NotificationAllOf';
export * from './NotificationHistorySuccessResponse';
export * from './NotificationSlice';
export * from './NotificationTarget';
export * from './NotificationWithMeta';
export * from './NotificationWithMetaAllOf';
export * from './Operator';
export * from './OutcomeData';
export * from './OutcomesData';
export * from './PlatformDeliveryData';
export * from './PlatformDeliveryDataEmailAllOf';
export * from './PlatformDeliveryDataSmsAllOf';
export * from './PropertiesBody';
export * from './PropertiesDeltas';
export * from './PropertiesObject';
export * from './Purchase';
export * from './RateLimitError';
export * from './Segment';
export * from './SegmentData';
export * from './SegmentDetails';
export * from './SegmentNotificationTarget';
export * from './SetInAppMessageEnabledRequest';
export * from './StartLiveActivityRequest';
export * from './StartLiveActivitySuccessResponse';
export * from './Subscription';
export * from './SubscriptionBody';
export * from './SubscriptionNotificationTarget';
export * from './TemplateResource';
export * from './TemplatesListResponse';
export * from './TransferSubscriptionRequestBody';
export * from './UpdateApiKeyRequest';
export * from './UpdateInAppMessageInput';
export * from './UpdateInAppMessageRequest';
export * from './UpdateJourneyNodeRequest';
export * from './UpdateJourneyRequest';
export * from './UpdateLiveActivityRequest';
export * from './UpdateLiveActivitySuccessResponse';
export * from './UpdateSegmentRequest';
export * from './UpdateSegmentSuccessResponse';
export * from './UpdateTemplateRequest';
export * from './UpdateUserRequest';
export * from './User';
export * from './UserIdentityBody';
export * from './WebButton';

import { ApiKeyToken    , ApiKeyTokenIpAllowlistModeEnum    } from './ApiKeyToken';
import { ApiKeyTokensListResponse } from './ApiKeyTokensListResponse';
import { App            , AppApnsEnvEnum                        } from './App';
import { AuditLogActor } from './AuditLogActor';
import { AuditLogContext } from './AuditLogContext';
import { AuditLogEvent } from './AuditLogEvent';
import { AuditLogTarget } from './AuditLogTarget';
import { BasicNotification             , BasicNotificationTargetChannelEnum     , BasicNotificationAggregationEnum                                                                                             , BasicNotificationKindEnum          , BasicNotificationHuaweiCategoryEnum    } from './BasicNotification';
import { BasicNotificationAllOf   , BasicNotificationAllOfAggregationEnum                                                                                             , BasicNotificationAllOfKindEnum          , BasicNotificationAllOfHuaweiCategoryEnum    } from './BasicNotificationAllOf';
import { BasicNotificationAllOfAndroidBackgroundLayout } from './BasicNotificationAllOfAndroidBackgroundLayout';
import { Button } from './Button';
import { CopyTemplateRequest } from './CopyTemplateRequest';
import { CreateApiKeyRequest , CreateApiKeyRequestIpAllowlistModeEnum    } from './CreateApiKeyRequest';
import { CreateApiKeyResponse } from './CreateApiKeyResponse';
import { CreateInAppMessageInput } from './CreateInAppMessageInput';
import { CreateInAppMessageRequest } from './CreateInAppMessageRequest';
import { CreateJourneyRequest } from './CreateJourneyRequest';
import { CreateNotificationSuccessResponse } from './CreateNotificationSuccessResponse';
import { CreateSegmentConflictResponse } from './CreateSegmentConflictResponse';
import { CreateSegmentSuccessResponse } from './CreateSegmentSuccessResponse';
import { CreateTemplateRequest } from './CreateTemplateRequest';
import { CreateUserConflictResponse } from './CreateUserConflictResponse';
import { CreateUserConflictResponseErrorsInner } from './CreateUserConflictResponseErrorsInner';
import { CreateUserConflictResponseErrorsItemsMeta } from './CreateUserConflictResponseErrorsItemsMeta';
import { CustomEvent } from './CustomEvent';
import { CustomEventsRequest } from './CustomEventsRequest';
import { DeliveryData } from './DeliveryData';
import { DuplicateJourneyOverrides } from './DuplicateJourneyOverrides';
import { DuplicateJourneyRequest } from './DuplicateJourneyRequest';
import { EmailMetrics } from './EmailMetrics';
import { EmailProviderMetrics } from './EmailProviderMetrics';
import { EmailProviderMetricsEvent } from './EmailProviderMetricsEvent';
import { EmailProviderMetricsResponse } from './EmailProviderMetricsResponse';
import { EmailProviderMetricsTimeseriesResponse } from './EmailProviderMetricsTimeseriesResponse';
import { EmailReputationResponse } from './EmailReputationResponse';
import { EmailReputationWindow } from './EmailReputationWindow';
import { EmailWarmUp , EmailWarmUpStrategyEnum  , EmailWarmUpStatusEnum    } from './EmailWarmUp';
import { EmailWarmUpRequest , EmailWarmUpRequestStrategyEnum   } from './EmailWarmUpRequest';
import { EmailWarmUpStage } from './EmailWarmUpStage';
import { EstimateNotificationRecipientsRequest     , EstimateNotificationRecipientsRequestTargetChannelEnum   } from './EstimateNotificationRecipientsRequest';
import { EstimateNotificationRecipientsRequestAllOf   , EstimateNotificationRecipientsRequestAllOfTargetChannelEnum   } from './EstimateNotificationRecipientsRequestAllOf';
import { EstimateNotificationRecipientsSuccessResponse } from './EstimateNotificationRecipientsSuccessResponse';
import { ExportEventsSuccessResponse } from './ExportEventsSuccessResponse';
import { ExportSubscriptionsFilter, ExportSubscriptionsFilterFieldEnum  , ExportSubscriptionsFilterRelationEnum    } from './ExportSubscriptionsFilter';
import { ExportSubscriptionsRequestBody } from './ExportSubscriptionsRequestBody';
import { ExportSubscriptionsSuccessResponse } from './ExportSubscriptionsSuccessResponse';
import { Filter       , FilterRelationEnum   } from './Filter';
import { FilterExpression       , FilterExpressionRelationEnum  , FilterExpressionOperatorEnum   } from './FilterExpression';
import { GenericError } from './GenericError';
import { GenericSuccessBoolResponse } from './GenericSuccessBoolResponse';
import { GetNotificationHistoryRequestBody, GetNotificationHistoryRequestBodyEventsEnum     } from './GetNotificationHistoryRequestBody';
import { GetSegmentSuccessResponse } from './GetSegmentSuccessResponse';
import { GetSegmentsSuccessResponse } from './GetSegmentsSuccessResponse';
import { InAppMessageDeleteResponse } from './InAppMessageDeleteResponse';
import { InAppMessageDetail   , InAppMessageDetailStatusEnum       , InAppMessageDetailCreatedSourceEnum           } from './InAppMessageDetail';
import { InAppMessageDetailResponse } from './InAppMessageDetailResponse';
import { InAppMessageIdPayload } from './InAppMessageIdPayload';
import { InAppMessageIdResponse } from './InAppMessageIdResponse';
import { InAppMessageListItem   , InAppMessageListItemStatusEnum       , InAppMessageListItemCreatedSourceEnum    } from './InAppMessageListItem';
import { InAppMessageListPayload } from './InAppMessageListPayload';
import { InAppMessageListResponse } from './InAppMessageListResponse';
import { InAppMessageStatsPayload } from './InAppMessageStatsPayload';
import { InAppMessageStatsResponse } from './InAppMessageStatsResponse';
import { InAppMessageStatsRow } from './InAppMessageStatsRow';
import { InAppMessageStatusPayload, InAppMessageStatusPayloadStatusEnum   } from './InAppMessageStatusPayload';
import { InAppMessageStatusResponse } from './InAppMessageStatusResponse';
import { InAppMessageTriggerCondition , InAppMessageTriggerConditionKindEnum   , InAppMessageTriggerConditionOperatorEnum    } from './InAppMessageTriggerCondition';
import { InAppMessageTriggerSet } from './InAppMessageTriggerSet';
import { Journey    , JourneyStateEnum              } from './Journey';
import { JourneyAudience, JourneyAudienceKindEnum        } from './JourneyAudience';
import { JourneyBranch } from './JourneyBranch';
import { JourneyBranchStats } from './JourneyBranchStats';
import { JourneyCondition, JourneyConditionKindEnum    , JourneyConditionActionEnum        } from './JourneyCondition';
import { JourneyEarlyExit } from './JourneyEarlyExit';
import { JourneyEarlyExitRules } from './JourneyEarlyExitRules';
import { JourneyEarlyExitRulesOnEvent } from './JourneyEarlyExitRulesOnEvent';
import { JourneyEarlyExitRulesOnSegment } from './JourneyEarlyExitRulesOnSegment';
import { JourneyEventAttribute , JourneyEventAttributeOperatorEnum    } from './JourneyEventAttribute';
import { JourneyListAudience, JourneyListAudienceKindEnum   } from './JourneyListAudience';
import { JourneyListItem   , JourneyListItemStateEnum           } from './JourneyListItem';
import { JourneyListResponse } from './JourneyListResponse';
import { JourneyMessageStats } from './JourneyMessageStats';
import { JourneyNode , JourneyNodeKindEnum     , JourneyNodeRelativeToEnum              } from './JourneyNode';
import { JourneyNodeStats, JourneyNodeStatsKindEnum       } from './JourneyNodeStats';
import { JourneyReentryRules } from './JourneyReentryRules';
import { JourneySchedule } from './JourneySchedule';
import { JourneySchemaResponse, JourneySchemaResponseOperationEnum  , JourneySchemaResponseDocumentEnum    } from './JourneySchemaResponse';
import { JourneyStats } from './JourneyStats';
import { JourneyTimePoint } from './JourneyTimePoint';
import { JourneyTimeWindow } from './JourneyTimeWindow';
import { JourneyValidationError } from './JourneyValidationError';
import { JourneyValidationErrorResponse } from './JourneyValidationErrorResponse';
import { JourneyWaitUntilExpiration } from './JourneyWaitUntilExpiration';
import { LanguageStringMap } from './LanguageStringMap';
import { ListAuditLogsSuccessResponse } from './ListAuditLogsSuccessResponse';
import { Notification             , NotificationTargetChannelEnum     , NotificationAggregationEnum                                                                                             , NotificationKindEnum          , NotificationHuaweiCategoryEnum     } from './Notification';
import { NotificationAllOf } from './NotificationAllOf';
import { NotificationHistorySuccessResponse } from './NotificationHistorySuccessResponse';
import { NotificationSlice } from './NotificationSlice';
import { NotificationTarget             , NotificationTargetTargetChannelEnum   } from './NotificationTarget';
import { NotificationWithMeta             , NotificationWithMetaTargetChannelEnum     , NotificationWithMetaAggregationEnum                                                                                             , NotificationWithMetaKindEnum          , NotificationWithMetaHuaweiCategoryEnum                 } from './NotificationWithMeta';
import { NotificationWithMetaAllOf } from './NotificationWithMetaAllOf';
import { Operator, OperatorOperatorEnum   } from './Operator';
import { OutcomeData  , OutcomeDataAggregationEnum   } from './OutcomeData';
import { OutcomesData } from './OutcomesData';
import { PlatformDeliveryData } from './PlatformDeliveryData';
import { PlatformDeliveryDataEmailAllOf } from './PlatformDeliveryDataEmailAllOf';
import { PlatformDeliveryDataSmsAllOf } from './PlatformDeliveryDataSmsAllOf';
import { PropertiesBody } from './PropertiesBody';
import { PropertiesDeltas } from './PropertiesDeltas';
import { PropertiesObject } from './PropertiesObject';
import { Purchase } from './Purchase';
import { RateLimitError } from './RateLimitError';
import { Segment } from './Segment';
import { SegmentData } from './SegmentData';
import { SegmentDetails    , SegmentDetailsSourceEnum    } from './SegmentDetails';
import { SegmentNotificationTarget } from './SegmentNotificationTarget';
import { SetInAppMessageEnabledRequest } from './SetInAppMessageEnabledRequest';
import { StartLiveActivityRequest , StartLiveActivityRequestEventEnum                 } from './StartLiveActivityRequest';
import { StartLiveActivitySuccessResponse } from './StartLiveActivitySuccessResponse';
import { Subscription , SubscriptionTypeEnum                  } from './Subscription';
import { SubscriptionBody } from './SubscriptionBody';
import { SubscriptionNotificationTarget           , SubscriptionNotificationTargetTargetChannelEnum   } from './SubscriptionNotificationTarget';
import { TemplateResource    , TemplateResourceChannelEnum    } from './TemplateResource';
import { TemplatesListResponse } from './TemplatesListResponse';
import { TransferSubscriptionRequestBody } from './TransferSubscriptionRequestBody';
import { UpdateApiKeyRequest , UpdateApiKeyRequestIpAllowlistModeEnum    } from './UpdateApiKeyRequest';
import { UpdateInAppMessageInput } from './UpdateInAppMessageInput';
import { UpdateInAppMessageRequest } from './UpdateInAppMessageRequest';
import { UpdateJourneyNodeRequest   , UpdateJourneyNodeRequestRelativeToEnum               } from './UpdateJourneyNodeRequest';
import { UpdateJourneyRequest       , UpdateJourneyRequestStateEnum    } from './UpdateJourneyRequest';
import { UpdateLiveActivityRequest , UpdateLiveActivityRequestEventEnum            } from './UpdateLiveActivityRequest';
import { UpdateLiveActivitySuccessResponse } from './UpdateLiveActivitySuccessResponse';
import { UpdateSegmentRequest } from './UpdateSegmentRequest';
import { UpdateSegmentSuccessResponse } from './UpdateSegmentSuccessResponse';
import { UpdateTemplateRequest } from './UpdateTemplateRequest';
import { UpdateUserRequest } from './UpdateUserRequest';
import { User } from './User';
import { UserIdentityBody } from './UserIdentityBody';
import { WebButton } from './WebButton';

/* tslint:disable:no-unused-variable */
let primitives = [
                    "string",
                    "boolean",
                    "double",
                    "integer",
                    "long",
                    "float",
                    "number",
                    "any"
                 ];

const supportedMediaTypes: { [mediaType: string]: number } = {
  "application/json": Infinity,
  "application/octet-stream": 0,
  "application/x-www-form-urlencoded": 0
}


let enumsMap: Set<string> = new Set<string>([
    "ApiKeyTokenIpAllowlistModeEnum",
    "AppApnsEnvEnum",
    "BasicNotificationTargetChannelEnum",
    "BasicNotificationAggregationEnum",
    "BasicNotificationKindEnum",
    "BasicNotificationHuaweiCategoryEnum",
    "BasicNotificationAllOfAggregationEnum",
    "BasicNotificationAllOfKindEnum",
    "BasicNotificationAllOfHuaweiCategoryEnum",
    "CreateApiKeyRequestIpAllowlistModeEnum",
    "EmailWarmUpStrategyEnum",
    "EmailWarmUpStatusEnum",
    "EmailWarmUpRequestStrategyEnum",
    "EstimateNotificationRecipientsRequestTargetChannelEnum",
    "EstimateNotificationRecipientsRequestAllOfTargetChannelEnum",
    "ExportSubscriptionsFilterFieldEnum",
    "ExportSubscriptionsFilterRelationEnum",
    "FilterRelationEnum",
    "FilterExpressionRelationEnum",
    "FilterExpressionOperatorEnum",
    "GetNotificationHistoryRequestBodyEventsEnum",
    "InAppMessageDetailStatusEnum",
    "InAppMessageDetailCreatedSourceEnum",
    "InAppMessageListItemStatusEnum",
    "InAppMessageListItemCreatedSourceEnum",
    "InAppMessageStatusPayloadStatusEnum",
    "InAppMessageTriggerConditionKindEnum",
    "InAppMessageTriggerConditionOperatorEnum",
    "JourneyStateEnum",
    "JourneyAudienceKindEnum",
    "JourneyConditionKindEnum",
    "JourneyConditionActionEnum",
    "JourneyEventAttributeOperatorEnum",
    "JourneyListAudienceKindEnum",
    "JourneyListItemStateEnum",
    "JourneyNodeKindEnum",
    "JourneyNodeRelativeToEnum",
    "JourneyNodeStatsKindEnum",
    "JourneySchemaResponseOperationEnum",
    "JourneySchemaResponseDocumentEnum",
    "NotificationTargetChannelEnum",
    "NotificationAggregationEnum",
    "NotificationKindEnum",
    "NotificationHuaweiCategoryEnum",
    "NotificationTargetTargetChannelEnum",
    "NotificationWithMetaTargetChannelEnum",
    "NotificationWithMetaAggregationEnum",
    "NotificationWithMetaKindEnum",
    "NotificationWithMetaHuaweiCategoryEnum",
    "OperatorOperatorEnum",
    "OutcomeDataAggregationEnum",
    "SegmentDetailsSourceEnum",
    "StartLiveActivityRequestEventEnum",
    "SubscriptionTypeEnum",
    "SubscriptionNotificationTargetTargetChannelEnum",
    "TemplateResourceChannelEnum",
    "UpdateApiKeyRequestIpAllowlistModeEnum",
    "UpdateJourneyNodeRequestRelativeToEnum",
    "UpdateJourneyRequestStateEnum",
    "UpdateLiveActivityRequestEventEnum",
]);

let typeMap: {[index: string]: any} = {
    "ApiKeyToken": ApiKeyToken,
    "ApiKeyTokensListResponse": ApiKeyTokensListResponse,
    "App": App,
    "AuditLogActor": AuditLogActor,
    "AuditLogContext": AuditLogContext,
    "AuditLogEvent": AuditLogEvent,
    "AuditLogTarget": AuditLogTarget,
    "BasicNotification": BasicNotification,
    "BasicNotificationAllOf": BasicNotificationAllOf,
    "BasicNotificationAllOfAndroidBackgroundLayout": BasicNotificationAllOfAndroidBackgroundLayout,
    "Button": Button,
    "CopyTemplateRequest": CopyTemplateRequest,
    "CreateApiKeyRequest": CreateApiKeyRequest,
    "CreateApiKeyResponse": CreateApiKeyResponse,
    "CreateInAppMessageInput": CreateInAppMessageInput,
    "CreateInAppMessageRequest": CreateInAppMessageRequest,
    "CreateJourneyRequest": CreateJourneyRequest,
    "CreateNotificationSuccessResponse": CreateNotificationSuccessResponse,
    "CreateSegmentConflictResponse": CreateSegmentConflictResponse,
    "CreateSegmentSuccessResponse": CreateSegmentSuccessResponse,
    "CreateTemplateRequest": CreateTemplateRequest,
    "CreateUserConflictResponse": CreateUserConflictResponse,
    "CreateUserConflictResponseErrorsInner": CreateUserConflictResponseErrorsInner,
    "CreateUserConflictResponseErrorsItemsMeta": CreateUserConflictResponseErrorsItemsMeta,
    "CustomEvent": CustomEvent,
    "CustomEventsRequest": CustomEventsRequest,
    "DeliveryData": DeliveryData,
    "DuplicateJourneyOverrides": DuplicateJourneyOverrides,
    "DuplicateJourneyRequest": DuplicateJourneyRequest,
    "EmailMetrics": EmailMetrics,
    "EmailProviderMetrics": EmailProviderMetrics,
    "EmailProviderMetricsEvent": EmailProviderMetricsEvent,
    "EmailProviderMetricsResponse": EmailProviderMetricsResponse,
    "EmailProviderMetricsTimeseriesResponse": EmailProviderMetricsTimeseriesResponse,
    "EmailReputationResponse": EmailReputationResponse,
    "EmailReputationWindow": EmailReputationWindow,
    "EmailWarmUp": EmailWarmUp,
    "EmailWarmUpRequest": EmailWarmUpRequest,
    "EmailWarmUpStage": EmailWarmUpStage,
    "EstimateNotificationRecipientsRequest": EstimateNotificationRecipientsRequest,
    "EstimateNotificationRecipientsRequestAllOf": EstimateNotificationRecipientsRequestAllOf,
    "EstimateNotificationRecipientsSuccessResponse": EstimateNotificationRecipientsSuccessResponse,
    "ExportEventsSuccessResponse": ExportEventsSuccessResponse,
    "ExportSubscriptionsFilter": ExportSubscriptionsFilter,
    "ExportSubscriptionsRequestBody": ExportSubscriptionsRequestBody,
    "ExportSubscriptionsSuccessResponse": ExportSubscriptionsSuccessResponse,
    "Filter": Filter,
    "FilterExpression": FilterExpression,
    "GenericError": GenericError,
    "GenericSuccessBoolResponse": GenericSuccessBoolResponse,
    "GetNotificationHistoryRequestBody": GetNotificationHistoryRequestBody,
    "GetSegmentSuccessResponse": GetSegmentSuccessResponse,
    "GetSegmentsSuccessResponse": GetSegmentsSuccessResponse,
    "InAppMessageDeleteResponse": InAppMessageDeleteResponse,
    "InAppMessageDetail": InAppMessageDetail,
    "InAppMessageDetailResponse": InAppMessageDetailResponse,
    "InAppMessageIdPayload": InAppMessageIdPayload,
    "InAppMessageIdResponse": InAppMessageIdResponse,
    "InAppMessageListItem": InAppMessageListItem,
    "InAppMessageListPayload": InAppMessageListPayload,
    "InAppMessageListResponse": InAppMessageListResponse,
    "InAppMessageStatsPayload": InAppMessageStatsPayload,
    "InAppMessageStatsResponse": InAppMessageStatsResponse,
    "InAppMessageStatsRow": InAppMessageStatsRow,
    "InAppMessageStatusPayload": InAppMessageStatusPayload,
    "InAppMessageStatusResponse": InAppMessageStatusResponse,
    "InAppMessageTriggerCondition": InAppMessageTriggerCondition,
    "InAppMessageTriggerSet": InAppMessageTriggerSet,
    "Journey": Journey,
    "JourneyAudience": JourneyAudience,
    "JourneyBranch": JourneyBranch,
    "JourneyBranchStats": JourneyBranchStats,
    "JourneyCondition": JourneyCondition,
    "JourneyEarlyExit": JourneyEarlyExit,
    "JourneyEarlyExitRules": JourneyEarlyExitRules,
    "JourneyEarlyExitRulesOnEvent": JourneyEarlyExitRulesOnEvent,
    "JourneyEarlyExitRulesOnSegment": JourneyEarlyExitRulesOnSegment,
    "JourneyEventAttribute": JourneyEventAttribute,
    "JourneyListAudience": JourneyListAudience,
    "JourneyListItem": JourneyListItem,
    "JourneyListResponse": JourneyListResponse,
    "JourneyMessageStats": JourneyMessageStats,
    "JourneyNode": JourneyNode,
    "JourneyNodeStats": JourneyNodeStats,
    "JourneyReentryRules": JourneyReentryRules,
    "JourneySchedule": JourneySchedule,
    "JourneySchemaResponse": JourneySchemaResponse,
    "JourneyStats": JourneyStats,
    "JourneyTimePoint": JourneyTimePoint,
    "JourneyTimeWindow": JourneyTimeWindow,
    "JourneyValidationError": JourneyValidationError,
    "JourneyValidationErrorResponse": JourneyValidationErrorResponse,
    "JourneyWaitUntilExpiration": JourneyWaitUntilExpiration,
    "LanguageStringMap": LanguageStringMap,
    "ListAuditLogsSuccessResponse": ListAuditLogsSuccessResponse,
    "Notification": Notification,
    "NotificationAllOf": NotificationAllOf,
    "NotificationHistorySuccessResponse": NotificationHistorySuccessResponse,
    "NotificationSlice": NotificationSlice,
    "NotificationTarget": NotificationTarget,
    "NotificationWithMeta": NotificationWithMeta,
    "NotificationWithMetaAllOf": NotificationWithMetaAllOf,
    "Operator": Operator,
    "OutcomeData": OutcomeData,
    "OutcomesData": OutcomesData,
    "PlatformDeliveryData": PlatformDeliveryData,
    "PlatformDeliveryDataEmailAllOf": PlatformDeliveryDataEmailAllOf,
    "PlatformDeliveryDataSmsAllOf": PlatformDeliveryDataSmsAllOf,
    "PropertiesBody": PropertiesBody,
    "PropertiesDeltas": PropertiesDeltas,
    "PropertiesObject": PropertiesObject,
    "Purchase": Purchase,
    "RateLimitError": RateLimitError,
    "Segment": Segment,
    "SegmentData": SegmentData,
    "SegmentDetails": SegmentDetails,
    "SegmentNotificationTarget": SegmentNotificationTarget,
    "SetInAppMessageEnabledRequest": SetInAppMessageEnabledRequest,
    "StartLiveActivityRequest": StartLiveActivityRequest,
    "StartLiveActivitySuccessResponse": StartLiveActivitySuccessResponse,
    "Subscription": Subscription,
    "SubscriptionBody": SubscriptionBody,
    "SubscriptionNotificationTarget": SubscriptionNotificationTarget,
    "TemplateResource": TemplateResource,
    "TemplatesListResponse": TemplatesListResponse,
    "TransferSubscriptionRequestBody": TransferSubscriptionRequestBody,
    "UpdateApiKeyRequest": UpdateApiKeyRequest,
    "UpdateInAppMessageInput": UpdateInAppMessageInput,
    "UpdateInAppMessageRequest": UpdateInAppMessageRequest,
    "UpdateJourneyNodeRequest": UpdateJourneyNodeRequest,
    "UpdateJourneyRequest": UpdateJourneyRequest,
    "UpdateLiveActivityRequest": UpdateLiveActivityRequest,
    "UpdateLiveActivitySuccessResponse": UpdateLiveActivitySuccessResponse,
    "UpdateSegmentRequest": UpdateSegmentRequest,
    "UpdateSegmentSuccessResponse": UpdateSegmentSuccessResponse,
    "UpdateTemplateRequest": UpdateTemplateRequest,
    "UpdateUserRequest": UpdateUserRequest,
    "User": User,
    "UserIdentityBody": UserIdentityBody,
    "WebButton": WebButton,
}

export class ObjectSerializer {
    public static findCorrectType(data: any, expectedType: string) {
        if (data == undefined) {
            return expectedType;
        } else if (primitives.indexOf(expectedType.toLowerCase()) !== -1) {
            return expectedType;
        } else if (expectedType === "Date") {
            return expectedType;
        } else {
            if (enumsMap.has(expectedType)) {
                return expectedType;
            }

            if (!typeMap[expectedType]) {
                return expectedType; // w/e we don't know the type
            }

            // Check the discriminator
            let discriminatorProperty = typeMap[expectedType].discriminator;
            if (discriminatorProperty == null) {
                return expectedType; // the type does not have a discriminator. use it.
            } else {
                if (data[discriminatorProperty]) {
                    var discriminatorType = data[discriminatorProperty];
                    if(typeMap[discriminatorType]){
                        return discriminatorType; // use the type given in the discriminator
                    } else {
                        return expectedType; // discriminator did not map to a type
                    }
                } else {
                    return expectedType; // discriminator was not present (or an empty string)
                }
            }
        }
    }

    public static serialize(data: any, type: string, format: string) {
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            for (let index in data) {
                let date = data[index];
                transformedData.push(ObjectSerializer.serialize(date, subType, format));
            }
            return transformedData;
        } else if (type === "Date") {
            if (format == "date") {
                let month = data.getMonth()+1
                month = month < 10 ? "0" + month.toString() : month.toString()
                let day = data.getDate();
                day = day < 10 ? "0" + day.toString() : day.toString();

                return data.getFullYear() + "-" + month + "-" + day;
            } else {
                return data.toISOString();
            }
        } else {
            if (enumsMap.has(type)) {
                return data;
            }
            if (!typeMap[type]) { // in case we dont know the type
                return data;
            }

            // Get the actual type of this object
            type = this.findCorrectType(data, type);

            // get the map for the correct type.
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            let instance: {[index: string]: any} = {};
            for (let index in attributeTypes) {
                let attributeType = attributeTypes[index];
                instance[attributeType.baseName] = ObjectSerializer.serialize(data[attributeType.name], attributeType.type, attributeType.format);
            }
            return instance;
        }
    }

    public static deserialize(data: any, type: string, format: string) {
        // polymorphism may change the actual type.
        type = ObjectSerializer.findCorrectType(data, type);
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            for (let index in data) {
                let date = data[index];
                transformedData.push(ObjectSerializer.deserialize(date, subType, format));
            }
            return transformedData;
        } else if (type === "Date") {
            return new Date(data);
        } else {
            if (enumsMap.has(type)) {// is Enum
                return data;
            }

            if (!typeMap[type]) { // dont know the type
                return data;
            }
            if (typeof data !== "object") {
                // A model type was requested but the data isn't an object —
                // e.g. the raw string parse() falls back to for non-JSON error
                // bodies. Return it unchanged so the raw text stays available
                // on ApiException.body instead of an empty model instance.
                return data;
            }
            let instance = new typeMap[type]();
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            for (let index in attributeTypes) {
                let attributeType = attributeTypes[index];
                let value = ObjectSerializer.deserialize(data[attributeType.baseName], attributeType.type, attributeType.format);
                if (value !== undefined) {
                    instance[attributeType.name] = value;
                }
            }
            return instance;
        }
    }


    /**
     * Normalize media type
     *
     * We currently do not handle any media types attributes, i.e. anything
     * after a semicolon. All content is assumed to be UTF-8 compatible.
     */
    public static normalizeMediaType(mediaType: string | undefined): string | undefined {
        if (mediaType === undefined) {
            return undefined;
        }
        return mediaType.split(";")[0].trim().toLowerCase();
    }

    /**
     * From a list of possible media types, choose the one we can handle best.
     *
     * The order of the given media types does not have any impact on the choice
     * made.
     */
    public static getPreferredMediaType(mediaTypes: Array<string>): string {
        /** According to OAS 3 we should default to json */
        if (!mediaTypes) {
            return "application/json";
        }

        const normalMediaTypes = mediaTypes.map(this.normalizeMediaType);
        let selectedMediaType: string | undefined = undefined;
        let selectedRank: number = -Infinity;
        for (const mediaType of normalMediaTypes) {
            if (supportedMediaTypes[mediaType!] > selectedRank) {
                selectedMediaType = mediaType;
                selectedRank = supportedMediaTypes[mediaType!];
            }
        }

        if (selectedMediaType === undefined) {
            throw new Error("None of the given media types are supported: " + mediaTypes.join(", "));
        }

        return selectedMediaType!;
    }

    /**
     * Convert data to a string according the given media type
     */
    public static stringify(data: any, mediaType: string): string {
        if (mediaType === "application/json") {
            return JSON.stringify(data);
        }

        throw new Error("The mediaType " + mediaType + " is not supported by ObjectSerializer.stringify.");
    }

    /**
     * Parse data from a string according to the given media type
     */
    public static parse(rawData: string, mediaType: string | undefined) {
        if (mediaType === undefined) {
            throw new Error("Cannot parse content. No Content-Type defined.");
        }

        if (mediaType === "application/json" || mediaType.endsWith("+json")) {
            return JSON.parse(rawData);
        }

        // Some responses (e.g. edge/proxy errors) declare a non-JSON media
        // type such as text/plain while carrying a JSON body. Attempt JSON so
        // the response processors can still construct a typed ApiException
        // with the real error payload instead of throwing here and masking it.
        try {
            return JSON.parse(rawData);
        } catch (err) {
            return rawData;
        }
    }
}
