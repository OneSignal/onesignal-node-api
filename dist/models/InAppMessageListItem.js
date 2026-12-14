"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageListItem = void 0;
class InAppMessageListItem {
    static getAttributeTypeMap() {
        return InAppMessageListItem.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageListItem = InAppMessageListItem;
InAppMessageListItem.discriminator = undefined;
InAppMessageListItem.attributeTypeMap = [
    {
        "name": "id",
        "baseName": "id",
        "type": "string",
        "format": ""
    },
    {
        "name": "app_id",
        "baseName": "app_id",
        "type": "string",
        "format": ""
    },
    {
        "name": "name",
        "baseName": "name",
        "type": "string",
        "format": ""
    },
    {
        "name": "status",
        "baseName": "status",
        "type": "InAppMessageListItemStatusEnum",
        "format": ""
    },
    {
        "name": "enabled",
        "baseName": "enabled",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "is_active",
        "baseName": "is_active",
        "type": "boolean",
        "format": ""
    },
    {
        "name": "start_time",
        "baseName": "start_time",
        "type": "string",
        "format": ""
    },
    {
        "name": "end_time",
        "baseName": "end_time",
        "type": "string",
        "format": ""
    },
    {
        "name": "created_at",
        "baseName": "created_at",
        "type": "string",
        "format": ""
    },
    {
        "name": "created_source",
        "baseName": "created_source",
        "type": "InAppMessageListItemCreatedSourceEnum",
        "format": ""
    },
    {
        "name": "label_ids",
        "baseName": "label_ids",
        "type": "Array<string>",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageListItem.js.map