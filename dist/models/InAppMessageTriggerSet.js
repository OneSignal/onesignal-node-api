"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageTriggerSet = void 0;
class InAppMessageTriggerSet {
    static getAttributeTypeMap() {
        return InAppMessageTriggerSet.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageTriggerSet = InAppMessageTriggerSet;
InAppMessageTriggerSet.discriminator = undefined;
InAppMessageTriggerSet.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "string",
        "format": ""
    },
    {
        "name": "conditions",
        "baseName": "conditions",
        "type": "Array<InAppMessageTriggerCondition>",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageTriggerSet.js.map