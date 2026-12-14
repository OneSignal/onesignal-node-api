import { InAppMessageStatsRow } from './InAppMessageStatsRow';
export declare class InAppMessageStatsPayload {
    'stats'?: Array<InAppMessageStatsRow>;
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
