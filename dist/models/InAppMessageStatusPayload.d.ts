export declare class InAppMessageStatusPayload {
    'status'?: InAppMessageStatusPayloadStatusEnum;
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
export type InAppMessageStatusPayloadStatusEnum = "scheduled" | "active" | "complete" | "disabled";
