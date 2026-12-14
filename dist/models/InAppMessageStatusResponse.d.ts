import { InAppMessageStatusPayload } from './InAppMessageStatusPayload';
export declare class InAppMessageStatusResponse {
    'success'?: boolean;
    'payload'?: InAppMessageStatusPayload;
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
