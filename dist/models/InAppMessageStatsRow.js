"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InAppMessageStatsRow = void 0;
class InAppMessageStatsRow {
    static getAttributeTypeMap() {
        return InAppMessageStatsRow.attributeTypeMap;
    }
    constructor() {
    }
}
exports.InAppMessageStatsRow = InAppMessageStatsRow;
InAppMessageStatsRow.discriminator = undefined;
InAppMessageStatsRow.attributeTypeMap = [
    {
        "name": "page_name",
        "baseName": "page_name",
        "type": "string",
        "format": ""
    },
    {
        "name": "element_name",
        "baseName": "element_name",
        "type": "string",
        "format": ""
    },
    {
        "name": "impressions",
        "baseName": "impressions",
        "type": "number",
        "format": ""
    },
    {
        "name": "clicks",
        "baseName": "clicks",
        "type": "number",
        "format": ""
    }
];
//# sourceMappingURL=InAppMessageStatsRow.js.map