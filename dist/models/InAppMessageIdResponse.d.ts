import { InAppMessageIdPayload } from './InAppMessageIdPayload';
export declare class InAppMessageIdResponse {
    'success'?: boolean;
    'payload'?: InAppMessageIdPayload;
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
