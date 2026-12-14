"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageIdResponse = void 0;
class InAppMessageIdResponse {
    static getAttributeTypeMap() {
        return InAppMessageIdResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageIdResponse = InAppMessageIdResponse;
InAppMessageIdResponse.discriminator = undefined;
InAppMessageIdResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "InAppMessageIdPayload",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageIdResponse.js.map