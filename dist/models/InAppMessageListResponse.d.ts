import { InAppMessageListPayload } from './InAppMessageListPayload';
export declare class InAppMessageListResponse {
    'success'?: boolean;
    'payload'?: InAppMessageListPayload;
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
