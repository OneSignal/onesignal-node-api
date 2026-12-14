export declare class InAppMessageListItem {
    'id'?: string;
    'app_id'?: string;
    'name'?: string;
    'status'?: InAppMessageListItemStatusEnum;
    'enabled'?: boolean;
    'is_active'?: boolean;
    'start_time'?: string;
    'end_time'?: string;
    'created_at'?: string;
    'created_source'?: InAppMessageListItemCreatedSourceEnum;
    'label_ids'?: Array<string>;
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
export type InAppMessageListItemStatusEnum = "scheduled" | "active" | "complete" | "disabled";
export type InAppMessageListItemCreatedSourceEnum = "api" | "dashboard";
