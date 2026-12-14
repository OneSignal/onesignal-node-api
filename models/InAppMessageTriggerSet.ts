/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageTriggerCondition } from './InAppMessageTriggerCondition';
import { HttpFile } from '../http/http';

export class InAppMessageTriggerSet {
    /**
    * UUID of the trigger set. Returned in responses. Optional in requests.
    */
    'id'?: string;
    /**
    * Conditions that must all hold for the set to fire. Maximum 30.
    */
    'conditions': Array<InAppMessageTriggerCondition>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "id",
            "baseName": "id",
            "type": "string",
            "format": ""
        },
        {
            "name": "conditions",
            "baseName": "conditions",
            "type": "Array<InAppMessageTriggerCondition>",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageTriggerSet.attributeTypeMap;
    }

    public constructor() {
    }
}

