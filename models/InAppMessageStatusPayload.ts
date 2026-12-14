/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class InAppMessageStatusPayload {
    /**
    * The in-app message\'s new status: `disabled` after pausing. `active`, `scheduled`, or `complete` after resuming, depending on its schedule.
    */
    'status'?: InAppMessageStatusPayloadStatusEnum;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "status",
            "baseName": "status",
            "type": "InAppMessageStatusPayloadStatusEnum",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageStatusPayload.attributeTypeMap;
    }

    public constructor() {
    }
}


export type InAppMessageStatusPayloadStatusEnum = "scheduled" | "active" | "complete" | "disabled" ;

