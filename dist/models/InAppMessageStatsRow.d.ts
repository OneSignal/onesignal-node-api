export declare class InAppMessageStatsRow {
    'page_name'?: string;
    'element_name'?: string;
    'impressions'?: number;
    'clicks'?: number;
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
