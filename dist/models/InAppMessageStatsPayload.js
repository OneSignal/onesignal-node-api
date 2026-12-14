"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageStatsPayload = void 0;
class InAppMessageStatsPayload {
    static getAttributeTypeMap() {
        return InAppMessageStatsPayload.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageStatsPayload = InAppMessageStatsPayload;
InAppMessageStatsPayload.discriminator = undefined;
InAppMessageStatsPayload.attributeTypeMap = [
    {
        "name": "stats",
        "baseName": "stats",
        "type": "Array<InAppMessageStatsRow>",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageStatsPayload.js.map