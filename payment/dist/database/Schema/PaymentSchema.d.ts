import { Types } from "mongoose";
export interface IPayment {
    id: string;
    userId: Types.ObjectId;
    payment_method_id: string;
    status: "succeeded" | "pending" | "canceled";
    paid: boolean;
    amount: number;
    createdAt: Date;
    isAuto?: boolean;
}
export declare const Payment: import("mongoose").Model<IPayment, {}, {}, {}, import("mongoose").Document<unknown, {}, IPayment, {}, import("mongoose").DefaultSchemaOptions> & IPayment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any, IPayment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=PaymentSchema.d.ts.map