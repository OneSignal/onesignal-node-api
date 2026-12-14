/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageDetail } from './InAppMessageDetail';
import { HttpFile } from '../http/http';

export class InAppMessageDetailResponse {
    /**
    * `true` when the request succeeded.
    */
    'success'?: boolean;
    'payload'?: InAppMessageDetail;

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
            "type": "InAppMessageDetail",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageDetailResponse.attributeTypeMap;
    }

    public constructor() {
    }
}

