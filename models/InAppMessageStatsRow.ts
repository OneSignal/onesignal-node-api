/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class InAppMessageStatsRow {
    /**
    * Present when `page_name` is in `group_by`.
    */
    'page_name'?: string;
    /**
    * Present when `element_name` is in `group_by`.
    */
    'element_name'?: string;
    /**
    * Impressions of the in-app message, or for a carousel, of the pages the row covers.
    */
    'impressions'?: number;
    /**
    * Clicks on the row\'s elements, counted per `click_type`.
    */
    'clicks'?: number;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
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
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageStatsRow.attributeTypeMap;
    }

    public constructor() {
    }
}

