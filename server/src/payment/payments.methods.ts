import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import conf from "../conf/conf.js";

export interface PaymentData {
  id: string;
  status: "pending" | "waiting_for_capture" | "succeeded" | "canceled";
  amount: {
    value: string;
    currency: "RUB" | "USD" | "EUR";
  };
  description: string;
  recipient: {
    account_id: string;
    gateway_id: string;
  };
  created_at: string;
  confirmation: {
    type: "redirect";
    confirmation_url: string;
  };
  test: boolean;
  paid: boolean;
  refundable: boolean;
  metadata?: {
    chat_id?: string | number;
    [key: string]: any;
  };
}

export type CreatePayResult =
  | {
      success: true;
      message: string;
      payment: PaymentData;
    }
  | {
      success: false;
      message: string;
      payment: null;
    };

export const create_pay = async (
  amount: number,
  chat_id: number,
  isAutoPay: boolean,
  email: string,
): Promise<CreatePayResult> => {
  try {
    const idempotenceKey = uuidv4();
    const receipt = {
      customer: {
        email,
      },
      items: [
        {
          description: "Доступ Family",
          quantity: "1.00",
          amount: {
            value: amount.toFixed(2),
            currency: "RUB",
          },
          vat_code: 1,
          payment_mode: "full_payment",
          payment_subject: "service",
        },
      ],
      tax_system_code: 6,
    };
    const response = await axios.post(
      "https://api.yookassa.ru/v3/payments",
      {
        amount: {
          value: amount.toFixed(2),
          currency: "RUB",
        },
        capture: true,
        confirmation: {
          type: "redirect",
          return_url: `https://t.me/${conf.BOT_TAG}`,
        },
        description: `Пополнение баланса на ${amount} руб.`,
        receipt,
        metadata: { chat_id, isAutoPay },
      },
      {
        auth: {
          username: conf.SHOP_ID,
          password: conf.YOOUKASSA_SECKRET_KEY,
        },
        headers: {
          "Idempotence-Key": idempotenceKey,
          "Content-Type": "application/json",
        },
      },
    );

    const payment = response.data;

    return {
      success: true,
      payment,
      message: "Платёж успешно создан.",
    };
  } catch (error: any) {
    console.error(
      "❌ Ошибка при создании платежа:",
      error.response?.data || error.message,
    );

    return {
      success: false,
      payment: null,
      message:
        error.response?.data?.description ||
        "Ошибка при создании платежа. Попробуйте позже.",
    };
  }
};
