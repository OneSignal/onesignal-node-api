import { InAppMessageTriggerSet } from './InAppMessageTriggerSet';
export declare class InAppMessageDetail {
    'id'?: string;
    'app_id'?: string;
    'name'?: string;
    'status'?: InAppMessageDetailStatusEnum;
    'enabled'?: boolean;
    'is_active'?: boolean;
    'start_time'?: string;
    'end_time'?: string;
    'created_at'?: string;
    'created_source'?: InAppMessageDetailCreatedSourceEnum;
    'label_ids'?: Array<string>;
    'display_duration'?: number;
    'redisplay_delay'?: number;
    'redisplay_limit'?: number;
    'included_segment_ids'?: Array<string>;
    'excluded_segment_ids'?: Array<string>;
    'triggers'?: Array<InAppMessageTriggerSet>;
    'html'?: string;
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
export type InAppMessageDetailStatusEnum = "scheduled" | "active" | "complete" | "disabled";
export type InAppMessageDetailCreatedSourceEnum = "api" | "dashboard";
