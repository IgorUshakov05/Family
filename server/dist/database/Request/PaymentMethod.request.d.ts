import { IPaymentMethod } from "../Schema/PaymentMethodSchema.js";
type CreatePaymentMethodData = Omit<IPaymentMethod, "user" | "createdAt" | "updatedAt" | "next_payment_date">;
export declare const create_payment_method: ({ chat_id, data, }: {
    chat_id: number;
    data: CreatePaymentMethodData;
}) => Promise<import("mongoose").Document<unknown, {}, IPaymentMethod, {}, import("mongoose").DefaultSchemaOptions> & IPaymentMethod & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
interface FindPaymentMethodParams {
    chat_id?: number;
    user_id?: string;
}
type FindPaymentMethodResult = {
    success: true;
    payment_method: {
        saved: boolean;
        payment_method_id: string;
        daysLeft: number;
        next_payment_date: Date | null;
    } | null;
} | {
    success: false;
    message: string;
};
export declare const find_payment_method: ({ chat_id, user_id, }: FindPaymentMethodParams) => Promise<FindPaymentMethodResult>;
interface ToggleAutoPaymentParams {
    chat_id: number;
    status: boolean;
}
type ToggleAutoPaymentResult = {
    success: true;
    message: string;
    saved: boolean;
} | {
    success: false;
    message: string;
};
export declare const toggle_auto_payment: ({ chat_id, status, }: ToggleAutoPaymentParams) => Promise<ToggleAutoPaymentResult>;
interface DayLostUserParams {
    chat_id?: number;
    user_id?: string;
}
type DayLostUserResult = {
    success: true;
    next_payment_date: Date | null;
} | {
    success: false;
    message: string;
};
export declare const day_lost_user: ({ chat_id, user_id, }: DayLostUserParams) => Promise<DayLostUserResult>;
export {};
//# sourceMappingURL=PaymentMethod.request.d.ts.map