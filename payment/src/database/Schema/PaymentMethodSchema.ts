import { model, Schema, Types } from "mongoose";

export enum PaymentMethodType {
  bank_card = "bank_card",
  yoo_money = "yoo_money",
  sberbank = "sberbank",
  tinkoff_bank = "tinkoff_bank",
  qiwi = "qiwi",
  sbp = "sbp",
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

const PaymentMethodSchema = new Schema<IPaymentMethod>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    payment_method_id: {
      type: String,
      required: true,
      unique: true,
    },
    next_payment_date: {
      type: Date,
      required: true,
    },
    type: {
      type: String,
      enum: Object.values(PaymentMethodType),
      required: true,
    },

    saved: {
      type: Boolean,
      required: true,
      default: false,
    },

    account_number: String,

    card: {
      first6: String,
      last4: String,
      card_type: String,
      expiry_month: String,
      expiry_year: String,
    },
  },
  {
    timestamps: true,
  },
);

PaymentMethodSchema.index({ user: 1, isActive: 1 });

export const PaymentMethod = model<IPaymentMethod>(
  "PaymentMethod",
  PaymentMethodSchema,
);
