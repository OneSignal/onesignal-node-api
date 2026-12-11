/**
 * OneSignal
 * A powerful way to send personalized messages at scale and build effective customer engagement strategies. Learn more at onesignal.com
 *
 * Contact: devrel@onesignal.com
 */

import { HttpFile } from '../http/http';

export class InAppMessageTriggerCondition {
    /**
    * UUID of the condition. Returned in responses. Optional in requests.
    */
    'id'?: string;
    /**
    * `custom` compares a trigger your app sets through the SDK. `session_time` is seconds since the current session started. `min_time_since` is seconds since the last in-app message was shown.
    */
    'kind': InAppMessageTriggerConditionKindEnum;
    /**
    * The trigger key your app sets through the SDK. Required for `custom`. Omit for the time kinds.
    */
    'property'?: string;
    /**
    * How the trigger value is compared with `value`.
    */
    'operator': InAppMessageTriggerConditionOperatorEnum;
    /**
    * A string for `custom`. An integer from `1` to `2147483647` for `session_time` and `min_time_since`. Not required for `custom` with `exists` or `not_exists`.
    */
    'value'?: any;

    static readonly discriminator: string | undefined = undefined;

    static readonly attributeTypeMap: Array<{name: string, baseName: string, type: string, format: string}> = [
        {
            "name": "id",
            "baseName": "id",
            "type": "string",
            "format": ""
        },
        {
            "name": "kind",
            "baseName": "kind",
            "type": "InAppMessageTriggerConditionKindEnum",
            "format": ""
        },
        {
            "name": "property",
            "baseName": "property",
            "type": "string",
            "format": ""
        },
        {
            "name": "operator",
            "baseName": "operator",
            "type": "InAppMessageTriggerConditionOperatorEnum",
            "format": ""
        },
        {
            "name": "value",
            "baseName": "value",
            "type": "any",
            "format": ""
        }    ];

    static getAttributeTypeMap() {
        return InAppMessageTriggerCondition.attributeTypeMap;
    }

    public constructor() {
    }
}


export type InAppMessageTriggerConditionKindEnum = "custom" | "session_time" | "min_time_since" ;
export type InAppMessageTriggerConditionOperatorEnum = "greater" | "less" | "greater_or_equal" | "less_or_equal" | "equal" | "not_equal" | "exists" | "not_exists" ;

