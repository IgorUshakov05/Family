import type { Types } from "mongoose";
interface AggUser {
    _id: Types.ObjectId;
    id: string;
    login: string;
    chat_id: number;
    name?: string;
    surname?: string;
    avatar?: string;
    user_id_telegram?: string | null;
}
export interface PayTodayWithFamily {
    _id: Types.ObjectId;
    user: AggUser;
    familySize: number;
    next_payment_date: Date;
    payment_method_id: string;
    saved: boolean;
    type: string;
    account_number?: string;
}
export declare enum PaymentDay {
    YESTERDAY = -1,
    TODAY = 0,
    TOMORROW = 1,
    AFTER_TOMORROW = 2
}
export declare function getPayWithFamily(daysOffset: PaymentDay): Promise<PayTodayWithFamily[]>;
export {};
//# sourceMappingURL=PaymentMethod.request.d.ts.map