import { InAppMessageStatsPayload } from './InAppMessageStatsPayload';
export declare class InAppMessageStatsResponse {
    'success'?: boolean;
    'payload'?: InAppMessageStatsPayload;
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
