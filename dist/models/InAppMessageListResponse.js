"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageListResponse = void 0;
class InAppMessageListResponse {
    static getAttributeTypeMap() {
        return InAppMessageListResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageListResponse = InAppMessageListResponse;
InAppMessageListResponse.discriminator = undefined;
InAppMessageListResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "InAppMessageListPayload",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageListResponse.js.map