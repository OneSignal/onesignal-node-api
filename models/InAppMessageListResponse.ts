/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageListPayload } from './InAppMessageListPayload';
import { HttpFile } from '../http/http';

export class InAppMessageListResponse {
    /**
    * `true` when the request succeeded.
    */
    'success'?: boolean;
    'payload'?: InAppMessageListPayload;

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
            "type": "InAppMessageListPayload",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageListResponse.attributeTypeMap;
    }

    public constructor() {
    }
}

