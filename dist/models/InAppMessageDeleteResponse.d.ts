import { GenericSuccessBoolResponse } from './GenericSuccessBoolResponse';
export declare class InAppMessageDeleteResponse {
    'success'?: boolean;
    'payload'?: GenericSuccessBoolResponse;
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
