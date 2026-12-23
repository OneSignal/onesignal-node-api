/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class Button {
    'id': string;
    'text'?: string;
    'icon'?: string;
    /**
    * iOS 15+ only. Whether icon names a template image bundled in your app (custom) or an SF Symbol (system). Use custom or system. Defaults to custom when icon is set.
    */
    'icon_type'?: string;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "id",
            "baseName": "id",
            "type": "string",
            "format": ""
        },
        {
            "name": "text",
            "baseName": "text",
            "type": "string",
            "format": ""
        },
        {
            "name": "icon",
            "baseName": "icon",
            "type": "string",
            "format": ""
        },
        {
            "name": "icon_type",
            "baseName": "icon_type",
            "type": "string",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return Button.attributeTypeMap;
    }

    public constructor() {
    }
}

