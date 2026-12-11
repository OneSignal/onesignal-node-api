/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

/**
* Summary of an in-app message returned by the list endpoint.
*/
export class InAppMessageListItem {
    /**
    * UUID of the in-app message.
    */
    'id'?: string;
    /**
    * UUID of the app that owns the in-app message.
    */
    'app_id'?: string;
    /**
    * Name shown in the dashboard.
    */
    'name'?: string;
    /**
    * `scheduled` (enabled, before `start_time`), `active`, `complete` (past `end_time`), or `disabled` (paused or saved as a draft).
    */
    'status'?: InAppMessageListItemStatusEnum;
    /**
    * `false` while the in-app message is paused or saved as a draft.
    */
    'enabled'?: boolean;
    /**
    * `true` when the in-app message is enabled and inside its schedule.
    */
    'is_active'?: boolean;
    /**
    * When the in-app message becomes eligible to display.
    */
    'start_time'?: string;
    /**
    * When the in-app message stops displaying. `null` means no end.
    */
    'end_time'?: string;
    /**
    * When the in-app message was created.
    */
    'created_at'?: string;
    /**
    * `api` for in-app messages created through this API, otherwise `dashboard`.
    */
    'created_source'?: InAppMessageListItemCreatedSourceEnum;
    /**
    * Dashboard labels on the in-app message. Can be `null`. Read-only.
    */
    'label_ids'?: Array<string>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "id",
            "baseName": "id",
            "type": "string",
            "format": ""
        },
        {
            "name": "app_id",
            "baseName": "app_id",
            "type": "string",
            "format": ""
        },
        {
            "name": "name",
            "baseName": "name",
            "type": "string",
            "format": ""
        },
        {
            "name": "status",
            "baseName": "status",
            "type": "InAppMessageListItemStatusEnum",
            "format": ""
        },
        {
            "name": "enabled",
            "baseName": "enabled",
            "type": "boolean",
            "format": ""
        },
        {
            "name": "is_active",
            "baseName": "is_active",
            "type": "boolean",
            "format": ""
        },
        {
            "name": "start_time",
            "baseName": "start_time",
            "type": "string",
            "format": ""
        },
        {
            "name": "end_time",
            "baseName": "end_time",
            "type": "string",
            "format": ""
        },
        {
            "name": "created_at",
            "baseName": "created_at",
            "type": "string",
            "format": ""
        },
        {
            "name": "created_source",
            "baseName": "created_source",
            "type": "InAppMessageListItemCreatedSourceEnum",
            "format": ""
        },
        {
            "name": "label_ids",
            "baseName": "label_ids",
            "type": "Array<string>",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageListItem.attributeTypeMap;
    }

    public constructor() {
    }
}


export type InAppMessageListItemStatusEnum = "scheduled" | "active" | "complete" | "disabled" ;
export type InAppMessageListItemCreatedSourceEnum = "api" | "dashboard" ;

