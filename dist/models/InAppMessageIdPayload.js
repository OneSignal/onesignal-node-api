"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageIdPayload = void 0;
class InAppMessageIdPayload {
    static getAttributeTypeMap() {
        return InAppMessageIdPayload.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageIdPayload = InAppMessageIdPayload;
InAppMessageIdPayload.discriminator = undefined;
InAppMessageIdPayload.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "string",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageIdPayload.js.map