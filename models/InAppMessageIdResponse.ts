/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageIdPayload } from './InAppMessageIdPayload';
import { HttpFile } from '../http/http';

export class InAppMessageIdResponse {
    /**
    * `true` when the request succeeded.
    */
    'success'?: boolean;
    'payload'?: InAppMessageIdPayload;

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
            "type": "InAppMessageIdPayload",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageIdResponse.attributeTypeMap;
    }

    public constructor() {
    }
}

