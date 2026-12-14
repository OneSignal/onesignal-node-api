"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateInAppMessageRequest = void 0;
class CreateInAppMessageRequest {
    static getAttributeTypeMap() {
        return CreateInAppMessageRequest.attributeTypeMap;
    }
    constructor() {
    }
}
exports.CreateInAppMessageRequest = CreateInAppMessageRequest;
CreateInAppMessageRequest.discriminator = undefined;
CreateInAppMessageRequest.attributeTypeMap = [
    {
        "name": "is_draft",
        "baseName": "is_draft",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "in_app_message",
        "baseName": "in_app_message",
        "type": "CreateInAppMessageInput",
        "format": ""
    }
];
//# sourceMappingURL=CreateInAppMessageRequest.js.map