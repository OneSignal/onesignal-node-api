export declare class InAppMessageTriggerCondition {
    'id'?: string;
    'kind': InAppMessageTriggerConditionKindEnum;
    'property'?: string;
    'operator': InAppMessageTriggerConditionOperatorEnum;
    'value'?: any;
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
export type InAppMessageTriggerConditionKindEnum = "custom" | "session_time" | "min_time_since";
export type InAppMessageTriggerConditionOperatorEnum = "greater" | "less" | "greater_or_equal" | "less_or_equal" | "equal" | "not_equal" | "exists" | "not_exists";
