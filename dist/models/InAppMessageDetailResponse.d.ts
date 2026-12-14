import { InAppMessageDetail } from './InAppMessageDetail';
export declare class InAppMessageDetailResponse {
    'success'?: boolean;
    'payload'?: InAppMessageDetail;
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
