"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageStatusResponse = void 0;
class InAppMessageStatusResponse {
    static getAttributeTypeMap() {
        return InAppMessageStatusResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageStatusResponse = InAppMessageStatusResponse;
InAppMessageStatusResponse.discriminator = undefined;
InAppMessageStatusResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "InAppMessageStatusPayload",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageStatusResponse.js.map