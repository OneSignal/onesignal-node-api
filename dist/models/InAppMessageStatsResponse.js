"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageStatsResponse = void 0;
class InAppMessageStatsResponse {
    static getAttributeTypeMap() {
        return InAppMessageStatsResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageStatsResponse = InAppMessageStatsResponse;
InAppMessageStatsResponse.discriminator = undefined;
InAppMessageStatsResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "InAppMessageStatsPayload",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageStatsResponse.js.map