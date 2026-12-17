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

// {
//   type: 'notification',
//   event: 'payment.succeeded',
//   object: {
//     id: '32a63584-000f-5001-9000-115b314d3c07',
//     status: 'succeeded',
//     amount: { value: '300.00', currency: 'RUB' },
//     income_amount: { value: '289.50', currency: 'RUB' },
//     description: 'Пополнение баланса на 300 руб.',
//     recipient: { account_id: '384467', gateway_id: '2239374' },
//     payment_method: {
//       type: 'yoo_money',
//       id: '32a63584-000f-5001-9000-115b314d3c07',
//       saved: false,
//       status: 'inactive',
//       title: 'YooMoney wallet 410011758831136',
//       account_number: '410011758831136'
//     },
//     captured_at: '2026-12-05T14:38:03.467Z',
//     created_at: '2026-12-05T14:37:56.370Z',
//     test: true,
//     refunded_amount: { value: '0.00', currency: 'RUB' },
//     paid: true,
//     refundable: true,
//     metadata: { isAutoPay: 'false', chat_id: '7072113580' }
//   }
// }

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

// {
//   type: 'notification',
//   event: 'payment.succeeded',
//   object: {
//     id: '32a63584-000f-5001-9000-115b314d3c07',
//     status: 'succeeded',
//     amount: { value: '300.00', currency: 'RUB' },
//     income_amount: { value: '289.50', currency: 'RUB' },
//     description: 'Пополнение баланса на 300 руб.',
//     recipient: { account_id: '384467', gateway_id: '2239374' },
//     payment_method: {
//       type: 'yoo_money',
//       id: '32a63584-000f-5001-9000-115b314d3c07',
//       saved: false,
//       status: 'inactive',
//       title: 'YooMoney wallet 410011758831136',
//       account_number: '410011758831136'
//     },
//     captured_at: '2026-12-05T14:38:03.467Z',
//     created_at: '2026-12-05T14:37:56.370Z',
//     test: true,
//     refunded_amount: { value: '0.00', currency: 'RUB' },
//     paid: true,
//     refundable: true,
//     metadata: { isAutoPay: 'false', chat_id: '7072113580' }
//   }
// }
export const Payment = model<IPayment>("Payment", PaymentSchema);
