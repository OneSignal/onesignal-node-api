/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class ExportSubscriptionsFilter {
    /**
    * The Subscription property to filter on. device_type selects one platform, such as iOS push or email. channel selects one messaging channel: push, email, or SMS. subscription_status selects only subscribed or only unsubscribed Subscriptions. last_active selects Subscriptions last active before or after a timestamp.
    */
    'field': ExportSubscriptionsFilterFieldEnum;
    /**
    * The comparison operator. Use = for every field except last_active, which takes lt (before) or gt (after).
    */
    'relation': ExportSubscriptionsFilterRelationEnum;
    /**
    * The value to compare against. A subscription type such as iOSPush for device_type. push, email, or sms for channel. subscribed or unsubscribed for subscription_status. A Unix timestamp in seconds for last_active, sent as a string such as 1794614400, not as an integer.
    */
    'value': string;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "field",
            "baseName": "field",
            "type": "ExportSubscriptionsFilterFieldEnum",
            "format": ""
        },
        {
            "name": "relation",
            "baseName": "relation",
            "type": "ExportSubscriptionsFilterRelationEnum",
            "format": ""
        },
        {
            "name": "value",
            "baseName": "value",
            "type": "string",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return ExportSubscriptionsFilter.attributeTypeMap;
    }

    public constructor() {
    }
}


export type ExportSubscriptionsFilterFieldEnum = "device_type" | "channel" | "subscription_status" | "last_active" ;
export type ExportSubscriptionsFilterRelationEnum = "=" | "lt" | "gt" ;

