/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { CreateInAppMessageInput } from './CreateInAppMessageInput';
import { HttpFile } from '../http/http';

export class CreateInAppMessageRequest {
    /**
    * `true` saves the in-app message as a paused draft. `false` publishes it.
    */
    'is_draft': boolean;
    'in_app_message': CreateInAppMessageInput;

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
            "type": "CreateInAppMessageInput",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return CreateInAppMessageRequest.attributeTypeMap;
    }

    public constructor() {
    }
}

