import { CreateInAppMessageInput } from './CreateInAppMessageInput';
export declare class CreateInAppMessageRequest {
    'is_draft': boolean;
    'in_app_message': CreateInAppMessageInput;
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
