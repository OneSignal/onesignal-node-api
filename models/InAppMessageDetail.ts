/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageTriggerSet } from './InAppMessageTriggerSet';
import { HttpFile } from '../http/http';

/**
* Full in-app message returned by View in-app message.
*/
export class InAppMessageDetail {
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
    'status'?: InAppMessageDetailStatusEnum;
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
    'created_source'?: InAppMessageDetailCreatedSourceEnum;
    /**
    * Dashboard labels on the in-app message. Can be `null`. Read-only.
    */
    'label_ids'?: Array<string>;
    /**
    * Seconds the in-app message stays on screen. `0` keeps it until dismissed.
    */
    'display_duration'?: number;
    /**
    * Seconds between showings to the same user. `null` with a `null` `redisplay_limit` means the in-app message shows once.
    */
    'redisplay_delay'?: number;
    /**
    * Maximum re-showings per user. `2147483647` means unlimited.
    */
    'redisplay_limit'?: number;
    /**
    * UUIDs of the Segments the in-app message is shown to.
    */
    'included_segment_ids'?: Array<string>;
    /**
    * UUIDs of the Segments the in-app message is never shown to.
    */
    'excluded_segment_ids'?: Array<string>;
    /**
    * Trigger sets. The in-app message shows when any set fires. An empty array means the in-app message shows on app open.
    */
    'triggers'?: Array<InAppMessageTriggerSet>;
    /**
    * The in-app message\'s HTML. For an in-app message with language variants, the HTML of its default language. For an in-app message built with the Block Editor, the rendered HTML of its default language.
    */
    'html'?: string;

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
            "type": "InAppMessageDetailStatusEnum",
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
            "type": "InAppMessageDetailCreatedSourceEnum",
            "format": ""
        },
        {
            "name": "label_ids",
            "baseName": "label_ids",
            "type": "Array<string>",
            "format": ""
        },
        {
            "name": "display_duration",
            "baseName": "display_duration",
            "type": "number",
            "format": ""
        },
        {
            "name": "redisplay_delay",
            "baseName": "redisplay_delay",
            "type": "number",
            "format": ""
        },
        {
            "name": "redisplay_limit",
            "baseName": "redisplay_limit",
            "type": "number",
            "format": ""
        },
        {
            "name": "included_segment_ids",
            "baseName": "included_segment_ids",
            "type": "Array<string>",
            "format": ""
        },
        {
            "name": "excluded_segment_ids",
            "baseName": "excluded_segment_ids",
            "type": "Array<string>",
            "format": ""
        },
        {
            "name": "triggers",
            "baseName": "triggers",
            "type": "Array<InAppMessageTriggerSet>",
            "format": ""
        },
        {
            "name": "html",
            "baseName": "html",
            "type": "string",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageDetail.attributeTypeMap;
    }

    public constructor() {
    }
}


export type InAppMessageDetailStatusEnum = "scheduled" | "active" | "complete" | "disabled" ;
export type InAppMessageDetailCreatedSourceEnum = "api" | "dashboard" ;

