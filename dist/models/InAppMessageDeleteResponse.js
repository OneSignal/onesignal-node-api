"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageDeleteResponse = void 0;
class InAppMessageDeleteResponse {
    static getAttributeTypeMap() {
        return InAppMessageDeleteResponse.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageDeleteResponse = InAppMessageDeleteResponse;
InAppMessageDeleteResponse.discriminator = undefined;
InAppMessageDeleteResponse.attributeTypeMap = [
    {
        "name": "success",
        "baseName": "success",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "payload",
        "baseName": "payload",
        "type": "GenericSuccessBoolResponse",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageDeleteResponse.js.map