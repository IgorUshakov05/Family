import { Types } from "mongoose";
export declare enum PaymentMethodType {
    bank_card = "bank_card",
    yoo_money = "yoo_money",
    sberbank = "sberbank",
    tinkoff_bank = "tinkoff_bank",
    qiwi = "qiwi",
    sbp = "sbp"
}
export interface IPaymentMethod {
    user: Types.ObjectId;
    payment_method_id: string;
    type: PaymentMethodType;
    saved: boolean;
    next_payment_date: Date;
    account_number?: string;
    card?: {
        first6?: string;
        last4?: string;
        card_type?: string;
        expiry_month?: string;
        expiry_year?: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
export declare const PaymentMethod: import("mongoose").Model<IPaymentMethod, {}, {}, {}, import("mongoose").Document<unknown, {}, IPaymentMethod, {}, import("mongoose").DefaultSchemaOptions> & IPaymentMethod & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IPaymentMethod & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=PaymentMethodSchema.d.ts.map