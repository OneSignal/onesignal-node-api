"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageDetail = void 0;
class InAppMessageDetail {
    static getAttributeTypeMap() {
        return InAppMessageDetail.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageDetail = InAppMessageDetail;
InAppMessageDetail.discriminator = undefined;
InAppMessageDetail.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "string",
        "format": ""
    },
    {
        "name": "app_id",
        "baseName": "app_id",
        "type": "string",
        "format": ""
    },
    {
        "name": "name",
        "baseName": "name",
        "type": "string",
        "format": ""
    },
    {
        "name": "status",
        "baseName": "status",
        "type": "InAppMessageDetailStatusEnum",
        "format": ""
    },
    {
        "name": "enabled",
        "baseName": "enabled",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "is_active",
        "baseName": "is_active",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "start_time",
        "baseName": "start_time",
        "type": "string",
        "format": ""
    },
    {
        "name": "end_time",
        "baseName": "end_time",
        "type": "string",
        "format": ""
    },
    {
        "name": "created_at",
        "baseName": "created_at",
        "type": "string",
        "format": ""
    },
    {
        "name": "created_source",
        "baseName": "created_source",
        "type": "InAppMessageDetailCreatedSourceEnum",
        "format": ""
    },
    {
        "name": "label_ids",
        "baseName": "label_ids",
        "type": "Array<string>",
        "format": ""
    },
    {
        "name": "display_duration",
        "baseName": "display_duration",
        "type": "number",
        "format": ""
    },
    {
        "name": "redisplay_delay",
        "baseName": "redisplay_delay",
        "type": "number",
        "format": ""
    },
    {
        "name": "redisplay_limit",
        "baseName": "redisplay_limit",
        "type": "number",
        "format": ""
    },
    {
        "name": "included_segment_ids",
        "baseName": "included_segment_ids",
        "type": "Array<string>",
        "format": ""
    },
    {
        "name": "excluded_segment_ids",
        "baseName": "excluded_segment_ids",
        "type": "Array<string>",
        "format": ""
    },
    {
        "name": "triggers",
        "baseName": "triggers",
        "type": "Array<InAppMessageTriggerSet>",
        "format": ""
    },
    {
        "name": "html",
        "baseName": "html",
        "type": "string",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageDetail.js.map