/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { CustomEvent } from './CustomEvent';
import { HttpFile } from '../http/http';

export class CustomEventsRequest {
    /**
    * Array of event objects to be recorded. Maximum size of each event\'s properties is under 2 KB. Maximum size of request is 1 MB.
    */
    'events': Array<CustomEvent>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "events",
            "baseName": "events",
            "type": "Array<CustomEvent>",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return CustomEventsRequest.attributeTypeMap;
    }

    public constructor() {
    }
}

