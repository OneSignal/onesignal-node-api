/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { InAppMessageStatsRow } from './InAppMessageStatsRow';
import { HttpFile } from '../http/http';

export class InAppMessageStatsPayload {
    /**
    * One row per group. Exactly one row when `group_by` is omitted.
    */
    'stats'?: Array<InAppMessageStatsRow>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "stats",
            "baseName": "stats",
            "type": "Array<InAppMessageStatsRow>",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageStatsPayload.attributeTypeMap;
    }

    public constructor() {
    }
}

