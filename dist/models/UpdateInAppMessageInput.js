"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateInAppMessageInput = void 0;
class UpdateInAppMessageInput {
    static getAttributeTypeMap() {
        return UpdateInAppMessageInput.attributeTypeMap;
    }
    constructor() {
    }
}
exports.UpdateInAppMessageInput = UpdateInAppMessageInput;
UpdateInAppMessageInput.discriminator = undefined;
UpdateInAppMessageInput.attributeTypeMap = [
    {
        "name": "name",
        "baseName": "name",
        "type": "string",
        "format": ""
    },
    {
        "name": "display_duration",
        "baseName": "display_duration",
        "type": "number",
        "format": ""
    },
    {
        "name": "html",
        "baseName": "html",
        "type": "string",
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
        "name": "triggers",
        "baseName": "triggers",
        "type": "Array<InAppMessageTriggerSet>",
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
    }
];
//# sourceMappingURL=UpdateInAppMessageInput.js.map