"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObjectDefaultApi = void 0;
const ObservableAPI_1 = require("./ObservableAPI");
class ObjectDefaultApi {
    constructor(configuration, requestFactory, responseProcessor) {
        this.api = new ObservableAPI_1.ObservableDefaultApi(configuration, requestFactory, responseProcessor);
    }
    cancelNotification(param, options) {
        return this.api.cancelNotification(param.appId, param.notificationId, options).toPromise();
    }
    copyTemplateToApp(param, options) {
        return this.api.copyTemplateToApp(param.templateId, param.appId, param.copyTemplateRequest, options).toPromise();
    }
    createAlias(param, options) {
        return this.api.createAlias(param.appId, param.aliasLabel, param.aliasId, param.userIdentityBody, options).toPromise();
    }
    createAliasBySubscription(param, options) {
        return this.api.createAliasBySubscription(param.appId, param.subscriptionId, param.userIdentityBody, options).toPromise();
    }
    createApiKey(param, options) {
        return this.api.createApiKey(param.appId, param.createApiKeyRequest, options).toPromise();
    }
    createApp(param, options) {
        return this.api.createApp(param.app, options).toPromise();
    }
    createCustomEvents(param, options) {
        return this.api.createCustomEvents(param.appId, param.customEventsRequest, options).toPromise();
    }
    createInAppMessage(param, options) {
        return this.api.createInAppMessage(param.appId, param.createInAppMessageRequest, options).toPromise();
    }
    createJourney(param, options) {
        return this.api.createJourney(param.appId, param.createJourneyRequest, options).toPromise();
    }
    createNotification(param, options) {
        return this.api.createNotification(param.notification, options).toPromise();
    }
    createSegment(param, options) {
        return this.api.createSegment(param.appId, param.segment, options).toPromise();
    }
    createSubscription(param, options) {
        return this.api.createSubscription(param.appId, param.aliasLabel, param.aliasId, param.subscriptionBody, options).toPromise();
    }
    createTemplate(param, options) {
        return this.api.createTemplate(param.createTemplateRequest, options).toPromise();
    }
    createUser(param, options) {
        return this.api.createUser(param.appId, param.user, options).toPromise();
    }
    deleteAlias(param, options) {
        return this.api.deleteAlias(param.appId, param.aliasLabel, param.aliasId, param.aliasLabelToDelete, options).toPromise();
    }
    deleteApiKey(param, options) {
        return this.api.deleteApiKey(param.appId, param.tokenId, options).toPromise();
    }
    deleteInAppMessage(param, options) {
        return this.api.deleteInAppMessage(param.appId, param.inAppMessageId, options).toPromise();
    }
    deleteJourney(param, options) {
        return this.api.deleteJourney(param.appId, param.journeyId, options).toPromise();
    }
    deleteSegment(param, options) {
        return this.api.deleteSegment(param.appId, param.segmentId, options).toPromise();
    }
    deleteSubscription(param, options) {
        return this.api.deleteSubscription(param.appId, param.subscriptionId, options).toPromise();
    }
    deleteTemplate(param, options) {
        return this.api.deleteTemplate(param.templateId, param.appId, options).toPromise();
    }
    deleteUser(param, options) {
        return this.api.deleteUser(param.appId, param.aliasLabel, param.aliasId, options).toPromise();
    }
    duplicateJourney(param, options) {
        return this.api.duplicateJourney(param.appId, param.journeyId, param.duplicateJourneyRequest, options).toPromise();
    }
    estimateNotificationRecipients(param, options) {
        return this.api.estimateNotificationRecipients(param.estimateNotificationRecipientsRequest, options).toPromise();
    }
    exportEvents(param, options) {
        return this.api.exportEvents(param.notificationId, param.appId, options).toPromise();
    }
    exportSubscriptions(param, options) {
        return this.api.exportSubscriptions(param.appId, param.exportSubscriptionsRequestBody, options).toPromise();
    }
    getAliases(param, options) {
        return this.api.getAliases(param.appId, param.aliasLabel, param.aliasId, options).toPromise();
    }
    getAliasesBySubscription(param, options) {
        return this.api.getAliasesBySubscription(param.appId, param.subscriptionId, options).toPromise();
    }
    getApp(param, options) {
        return this.api.getApp(param.appId, options).toPromise();
    }
    getApps(param = {}, options) {
        return this.api.getApps(options).toPromise();
    }
    getEmailProviderMetrics(param, options) {
        return this.api.getEmailProviderMetrics(param.appId, param.domain, param.start, param.end, options).toPromise();
    }
    getEmailProviderMetricsTimeseries(param, options) {
        return this.api.getEmailProviderMetricsTimeseries(param.appId, param.domain, param.start, param.end, param.granularity, param.providers, options).toPromise();
    }
    getEmailReputation(param, options) {
        return this.api.getEmailReputation(param.appId, options).toPromise();
    }
    getJourneySchema(param, options) {
        return this.api.getJourneySchema(param.operation, options).toPromise();
    }
    getNotification(param, options) {
        return this.api.getNotification(param.appId, param.notificationId, options).toPromise();
    }
    getNotificationHistory(param, options) {
        return this.api.getNotificationHistory(param.notificationId, param.getNotificationHistoryRequestBody, options).toPromise();
    }
    getNotifications(param, options) {
        return this.api.getNotifications(param.appId, param.limit, param.offset, param.kind, param.timeOffset, options).toPromise();
    }
    getOutcomes(param, options) {
        return this.api.getOutcomes(param.appId, param.outcomeNames, param.outcomeNames2, param.outcomeTimeRange, param.outcomePlatforms, param.outcomeAttribution, options).toPromise();
    }
    getSegment(param, options) {
        return this.api.getSegment(param.appId, param.segmentId, param.includeSegmentDetail, options).toPromise();
    }
    getSegments(param, options) {
        return this.api.getSegments(param.appId, param.offset, param.limit, options).toPromise();
    }
    getUser(param, options) {
        return this.api.getUser(param.appId, param.aliasLabel, param.aliasId, options).toPromise();
    }
    listAuditLogs(param, options) {
        return this.api.listAuditLogs(param.organizationId, param.startTime, param.endTime, param.cursor, param.limit, param.appIds, param.actions, param.actorIds, param.actorEmails, param.targetTypes, param.targetIds, param.ipAddresses, options).toPromise();
    }
    pauseOrResumeInAppMessage(param, options) {
        return this.api.pauseOrResumeInAppMessage(param.appId, param.inAppMessageId, param.setInAppMessageEnabledRequest, options).toPromise();
    }
    rotateApiKey(param, options) {
        return this.api.rotateApiKey(param.appId, param.tokenId, options).toPromise();
    }
    startLiveActivity(param, options) {
        return this.api.startLiveActivity(param.appId, param.activityType, param.startLiveActivityRequest, options).toPromise();
    }
    transferSubscription(param, options) {
        return this.api.transferSubscription(param.appId, param.subscriptionId, param.transferSubscriptionRequestBody, options).toPromise();
    }
    unsubscribeEmailWithToken(param, options) {
        return this.api.unsubscribeEmailWithToken(param.appId, param.notificationId, param.token, options).toPromise();
    }
    updateApiKey(param, options) {
        return this.api.updateApiKey(param.appId, param.tokenId, param.updateApiKeyRequest, options).toPromise();
    }
    updateApp(param, options) {
        return this.api.updateApp(param.appId, param.app, options).toPromise();
    }
    updateInAppMessage(param, options) {
        return this.api.updateInAppMessage(param.appId, param.inAppMessageId, param.updateInAppMessageRequest, options).toPromise();
    }
    updateJourney(param, options) {
        return this.api.updateJourney(param.appId, param.journeyId, param.updateJourneyRequest, options).toPromise();
    }
    updateJourneyNode(param, options) {
        return this.api.updateJourneyNode(param.appId, param.journeyId, param.nodeId, param.updateJourneyNodeRequest, options).toPromise();
    }
    updateLiveActivity(param, options) {
        return this.api.updateLiveActivity(param.appId, param.activityId, param.updateLiveActivityRequest, options).toPromise();
    }
    updateSegment(param, options) {
        return this.api.updateSegment(param.appId, param.segmentId, param.updateSegmentRequest, options).toPromise();
    }
    updateSubscription(param, options) {
        return this.api.updateSubscription(param.appId, param.subscriptionId, param.subscriptionBody, options).toPromise();
    }
    updateSubscriptionByToken(param, options) {
        return this.api.updateSubscriptionByToken(param.appId, param.tokenType, param.token, param.subscriptionBody, options).toPromise();
    }
    updateTemplate(param, options) {
        return this.api.updateTemplate(param.templateId, param.appId, param.updateTemplateRequest, options).toPromise();
    }
    updateUser(param, options) {
        return this.api.updateUser(param.appId, param.aliasLabel, param.aliasId, param.updateUserRequest, options).toPromise();
    }
    viewApiKeys(param, options) {
        return this.api.viewApiKeys(param.appId, options).toPromise();
    }
    viewInAppMessage(param, options) {
        return this.api.viewInAppMessage(param.appId, param.inAppMessageId, options).toPromise();
    }
    viewInAppMessageStats(param, options) {
        return this.api.viewInAppMessageStats(param.appId, param.inAppMessageId, param.groupBy, param.clickType, param.pageNames, param.elementNames, param.showDeletedPages, param.showDeletedElements, options).toPromise();
    }
    viewInAppMessages(param, options) {
        return this.api.viewInAppMessages(param.appId, param.limit, param.offset, options).toPromise();
    }
    viewJourney(param, options) {
        return this.api.viewJourney(param.appId, param.journeyId, options).toPromise();
    }
    viewJourneyStats(param, options) {
        return this.api.viewJourneyStats(param.appId, param.journeyId, options).toPromise();
    }
    viewJourneys(param, options) {
        return this.api.viewJourneys(param.appId, param.cursor, param.limit, options).toPromise();
    }
    viewTemplate(param, options) {
        return this.api.viewTemplate(param.templateId, param.appId, options).toPromise();
    }
    viewTemplates(param, options) {
        return this.api.viewTemplates(param.appId, param.limit, param.offset, param.channel, param.name, options).toPromise();
    }
}
exports.ObjectDefaultApi = ObjectDefaultApi;
//# sourceMappingURL=ObjectParamAPI.js.map