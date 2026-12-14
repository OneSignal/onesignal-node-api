"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageListPayload = void 0;
class InAppMessageListPayload {
    static getAttributeTypeMap() {
        return InAppMessageListPayload.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageListPayload = InAppMessageListPayload;
InAppMessageListPayload.discriminator = undefined;
InAppMessageListPayload.attributeTypeMap = [
    {
        "name": "items",
        "baseName": "items",
        "type": "Array<InAppMessageListItem>",
        "format": ""
    },
    {
        "name": "limit",
        "baseName": "limit",
        "type": "number",
        "format": ""
    },
    {
        "name": "offset",
        "baseName": "offset",
        "type": "number",
        "format": ""
    },
    {
        "name": "total_count",
        "baseName": "total_count",
        "type": "number",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageListPayload.js.map