"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageStatusPayload = void 0;
class InAppMessageStatusPayload {
    static getAttributeTypeMap() {
        return InAppMessageStatusPayload.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageStatusPayload = InAppMessageStatusPayload;
InAppMessageStatusPayload.discriminator = undefined;
InAppMessageStatusPayload.attributeTypeMap = [
    {
        "name": "status",
        "baseName": "status",
        "type": "InAppMessageStatusPayloadStatusEnum",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageStatusPayload.js.map