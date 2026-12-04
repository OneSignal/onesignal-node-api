/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class JourneyEarlyExitRulesOnSegment {
    /**
    * The user exits the Journey when they belong to any included segment and no excluded segments.
    */
    'included_segment_ids'?: Array<string>;
    /**
    * If the user belongs to any excluded segment, this rule does not trigger an exit. The response omits this field when the list is empty.
    */
    'excluded_segment_ids'?: Array<string>;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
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
        return JourneyEarlyExitRulesOnSegment.attributeTypeMap;
    }

    public constructor() {
    }
}

