import { InAppMessageTriggerCondition } from './InAppMessageTriggerCondition';
export declare class InAppMessageTriggerSet {
    'id'?: string;
    'conditions': Array<InAppMessageTriggerCondition>;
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
