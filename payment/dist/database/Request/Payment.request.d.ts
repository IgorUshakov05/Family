import { IPayment } from "../Schema/PaymentSchema.js";
export declare const create_payment: ({ chat_id, amount, paid, payment_method_id, isAuto, status, }: {
    chat_id: number;
} & Omit<IPayment, "id" | "userId" | "createdAt">) => Promise<{
    success: boolean;
    message: string;
    payment: import("mongoose").Document<unknown, {}, IPayment, {}, import("mongoose").DefaultSchemaOptions> & IPayment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    };
} | {
    payment?: undefined;
    success: boolean;
    message: any;
}>;
export declare const find_payment: ({ payment_method_id, }: {
    payment_method_id: string;
}) => Promise<{
    success: boolean;
    message: any;
} | (import("mongoose").Document<unknown, {}, IPayment, {}, import("mongoose").DefaultSchemaOptions> & IPayment & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
//# sourceMappingURL=Payment.request.d.ts.map