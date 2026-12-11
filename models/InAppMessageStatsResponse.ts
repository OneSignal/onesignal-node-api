/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageStatsPayload } from './InAppMessageStatsPayload';
import { HttpFile } from '../http/http';

export class InAppMessageStatsResponse {
    /**
    * `true` when the request succeeded.
    */
    'success'?: boolean;
    'payload'?: InAppMessageStatsPayload;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "success",
            "baseName": "success",
            "type": "boolean",
            "format": ""
        },
        {
            "name": "payload",
            "baseName": "payload",
            "type": "InAppMessageStatsPayload",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageStatsResponse.attributeTypeMap;
    }

    public constructor() {
    }
}

