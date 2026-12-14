"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageDetailResponse = void 0;
class InAppMessageDetailResponse {
    static getAttributeTypeMap() {
        return InAppMessageDetailResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageDetailResponse = InAppMessageDetailResponse;
InAppMessageDetailResponse.discriminator = undefined;
InAppMessageDetailResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "InAppMessageDetail",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageDetailResponse.js.map