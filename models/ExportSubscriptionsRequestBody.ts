/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class ExportSubscriptionsRequestBody {
    /**
    * Additional columns to include in the CSV, added after the default columns. If omitted, the export contains only the default columns. Supported values: external_user_id, onesignal_id, location, country, rooted, ip, web_auth, web_p256, unsubscribed_at, notification_types, timezone_id, external_id, phone_number, test_subscription_name, as_id.
    */
    'extra_fields'?: Array<string>;
    /**
    * Export all devices with a last_active timestamp greater than this time.  Unixtime in seconds.
    */
    'last_active_since'?: string;
    /**
    * The name of a segment to filter the export. Only subscriptions that belong to this segment are included in the CSV. Cannot be sent with segment_id.
    */
    'segment_name'?: string;
    /**
    * The ID of a segment to filter the export, as a UUID. Only subscriptions that belong to this segment are included in the CSV. Cannot be sent with segment_name. Omit both fields to export all subscriptions in the app.
    */
    'segment_id'?: string;
    /**
    * Set to true to include unsubscribed subscriptions in the export. Defaults to false when segment_id or segment_name is provided, so segment-filtered exports only return subscribed subscriptions. Defaults to true when no segment is provided.
    */
    'include_unsubscribed'?: boolean;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "extra_fields",
            "baseName": "extra_fields",
            "type": "Array<string>",
            "format": ""
        },
        {
            "name": "last_active_since",
            "baseName": "last_active_since",
            "type": "string",
            "format": ""
        },
        {
            "name": "segment_name",
            "baseName": "segment_name",
            "type": "string",
            "format": ""
        },
        {
            "name": "segment_id",
            "baseName": "segment_id",
            "type": "string",
            "format": ""
        },
        {
            "name": "include_unsubscribed",
            "baseName": "include_unsubscribed",
            "type": "boolean",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return ExportSubscriptionsRequestBody.attributeTypeMap;
    }

    public constructor() {
    }
}

