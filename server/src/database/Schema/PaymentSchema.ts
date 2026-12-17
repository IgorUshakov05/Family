import { model, Schema, Types } from "mongoose";
import { v4 } from "uuid";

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



const PaymentSchema = new Schema<IPayment>(
  {
    id: { type: String, default: v4() },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    payment_method_id: { type: String, required: true, ref: "PaymentMethod" },
    paid: { type: Boolean, required: true },
    amount: { type: Number, required: true },
    createdAt: { type: Date, required: true },
    isAuto: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Payment = model<IPayment>("Payment", PaymentSchema);
