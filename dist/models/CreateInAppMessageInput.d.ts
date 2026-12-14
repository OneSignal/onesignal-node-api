import { InAppMessageTriggerSet } from './InAppMessageTriggerSet';
export declare class CreateInAppMessageInput {
    'name': string;
    'display_duration': number;
    'html': string;
    'start_time'?: string;
    'end_time'?: string;
    'triggers'?: Array<InAppMessageTriggerSet>;
    'redisplay_delay'?: number;
    'redisplay_limit'?: number;
    'included_segment_ids'?: Array<string>;
    'excluded_segment_ids'?: Array<string>;
    static readonly discriminator: string | undefined;
    static readonly attributeTypeMap: Array<{
        name: string;
        baseName: string;
        type: string;
        format: string;
    }>;
    static getAttributeTypeMap(): {
        name: string;
        baseName: string;
        type: string;
        format: string;
    }[];
    constructor();
}
