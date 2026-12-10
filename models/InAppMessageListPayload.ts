/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageListItem } from './InAppMessageListItem';
import { HttpFile } from '../http/http';

export class InAppMessageListPayload {
    /**
    * Summary objects, newest first.
    */
    'items'?: Array<InAppMessageListItem>;
    /**
    * Page size applied to this response.
    */
    'limit'?: number;
    /**
    * Number of in-app messages skipped.
    */
    'offset'?: number;
    /**
    * Total in-app messages in the app that this API can return.
    */
    'total_count'?: number;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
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
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageListPayload.attributeTypeMap;
    }

    public constructor() {
    }
}

