"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageTriggerCondition = void 0;
class InAppMessageTriggerCondition {
    static getAttributeTypeMap() {
        return InAppMessageTriggerCondition.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageTriggerCondition = InAppMessageTriggerCondition;
InAppMessageTriggerCondition.discriminator = undefined;
InAppMessageTriggerCondition.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "string",
        "format": ""
    },
    {
        "name": "kind",
        "baseName": "kind",
        "type": "InAppMessageTriggerConditionKindEnum",
        "format": ""
    },
    {
        "name": "property",
        "baseName": "property",
        "type": "string",
        "format": ""
    },
    {
        "name": "operator",
        "baseName": "operator",
        "type": "InAppMessageTriggerConditionOperatorEnum",
        "format": ""
    },
    {
        "name": "value",
        "baseName": "value",
        "type": "any",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageTriggerCondition.js.map