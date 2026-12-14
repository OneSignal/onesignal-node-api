import { InAppMessageListItem } from './InAppMessageListItem';
export declare class InAppMessageListPayload {
    'items'?: Array<InAppMessageListItem>;
    'limit'?: number;
    'offset'?: number;
    'total_count'?: number;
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
