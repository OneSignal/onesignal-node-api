import { UpdateInAppMessageInput } from './UpdateInAppMessageInput';
export declare class UpdateInAppMessageRequest {
    'is_draft': boolean;
    'in_app_message': UpdateInAppMessageInput;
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
