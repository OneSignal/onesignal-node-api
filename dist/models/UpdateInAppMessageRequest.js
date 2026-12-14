"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateInAppMessageRequest = void 0;
class UpdateInAppMessageRequest {
    static getAttributeTypeMap() {
        return UpdateInAppMessageRequest.attributeTypeMap;
    }
    constructor() {
    }
}
exports.UpdateInAppMessageRequest = UpdateInAppMessageRequest;
UpdateInAppMessageRequest.discriminator = undefined;
UpdateInAppMessageRequest.attributeTypeMap = [
    {
        "name": "is_draft",
        "baseName": "is_draft",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "in_app_message",
        "baseName": "in_app_message",
        "type": "UpdateInAppMessageInput",
        "format": ""
    }
];
//# sourceMappingURL=UpdateInAppMessageRequest.js.map