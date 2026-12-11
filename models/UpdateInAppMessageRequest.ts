/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { UpdateInAppMessageInput } from './UpdateInAppMessageInput';
import { HttpFile } from '../http/http';

export class UpdateInAppMessageRequest {
    /**
    * `true` saves the in-app message paused, and pauses it if it was live. `false` publishes it, including an in-app message that was paused before this update.
    */
    'is_draft': boolean;
    'in_app_message': UpdateInAppMessageInput;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "is_draft",
            "baseName": "is_draft",
            "type": "boolean",
            "format": ""
        },
        {
            "name": "in_app_message",
            "baseName": "in_app_message",
            "type": "UpdateInAppMessageInput",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return UpdateInAppMessageRequest.attributeTypeMap;
    }

    public constructor() {
    }
}

