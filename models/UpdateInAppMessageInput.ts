/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageTriggerSet } from './InAppMessageTriggerSet';
import { HttpFile } from '../http/http';

/**
* The in-app message definition. An update replaces the whole in-app message: `html`, `start_time`, `end_time`, and `triggers` are required on every request.
*/
export class UpdateInAppMessageInput {
    /**
    * Name shown in the dashboard.
    */
    'name': string;
    /**
    * Seconds the in-app message stays on screen. `0` keeps it until dismissed.
    */
    'display_duration': number;
    /**
    * The full HTML document to display. Stored as a new version on every update, so it is required even when unchanged. Limited to 20 distinct `data-onesignal-unique-label` values.
    */
    'html': string;
    /**
    * When the in-app message becomes eligible to display, in ISO 8601 format. Send the stored value back to keep it.
    */
    'start_time': string;
    /**
    * When the in-app message stops displaying, in ISO 8601 format. Must not be before `start_time`. The key is required. Send the stored value to keep it, or `null` for no end.
    */
    'end_time': string;
    /**
    * Trigger sets that decide when the in-app message shows. Maximum 30. The key is required. Send the stored sets to keep them, or `[]` to show on app open.
    */
    'triggers': Array<InAppMessageTriggerSet>;
    /**
    * Seconds between showings to the same user. Send together with `redisplay_limit`. Omit both to keep the stored pair. Send both as `null` to show the in-app message once.
    */
    'redisplay_delay'?: number;
    /**
    * Maximum re-showings per user. Send together with `redisplay_delay`. `2147483647` means unlimited.
    */
    'redisplay_limit'?: number;
    /**
    * UUIDs of the Segments the in-app message is shown to. Every ID must be a Segment of this app. Omit to keep the stored list. Send `[]` to clear it.
    */
    'included_segment_ids'?: Array<string>;
    /**
    * UUIDs of the Segments the in-app message is never shown to. Omit to keep the stored list. Send `[]` to clear it.
    */
    'excluded_segment_ids'?: Array<string>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "name",
            "baseName": "name",
            "type": "string",
            "format": ""
        },
        {
            "name": "display_duration",
            "baseName": "display_duration",
            "type": "number",
            "format": ""
        },
        {
            "name": "html",
            "baseName": "html",
            "type": "string",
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
            "name": "triggers",
            "baseName": "triggers",
            "type": "Array<InAppMessageTriggerSet>",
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
        }    ];

    static getAttributeTypeMap() {
        return UpdateInAppMessageInput.attributeTypeMap;
    }

    public constructor() {
    }
}

