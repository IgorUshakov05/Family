
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import conf from "../conf/conf.js";

const API = "https://api.yookassa.ru/v3";

export interface PaymentData {
  id: string;
  status:
    | "pending"
    | "waiting_for_capture"
    | "succeeded"
    | "canceled";

  amount: {
    value: string;
    currency: "RUB" | "USD" | "EUR";
  };

  description: string;

  payment_method?: {
    id: string;
    type: string;
    saved: boolean;
    title?: string;
    card?: {
      first6?: string;
      last4?: string;
      expiry_month?: string;
      expiry_year?: string;
      card_type?: string;
    };
  };

  confirmation?: {
    type: "redirect";
    confirmation_url: string;
  };

  created_at: string;
  paid: boolean;
  test: boolean;

  metadata?: {
    chat_id?: number;
    isAutoPay?: boolean;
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

const auth = {
  username: conf.SHOP_ID,
  password: conf.YOOUKASSA_SECKRET_KEY,
};

const headers = (key: string) => ({
  "Idempotence-Key": key,
  "Content-Type": "application/json",
});

const createReceipt = (
  amount: number,
  email: string,
  description: string,
) => ({
  customer: { email },
  items: [
    {
      description,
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
});

/**
 * Первый платеж.
 * Пользователь подтверждает оплату и привязывает карту.
 */
export const create_pay = async (
  amount: number,
  chat_id: number,
  isAutoPay: boolean,
  idempotenceKey: string,
  email: string,
): Promise<CreatePayResult> => {
  try {
    const response = await axios.post(
      `${API}/payments`,
      {
        amount: {
          value: amount.toFixed(2),
          currency: "RUB",
        },

        capture: true,

        save_payment_method: isAutoPay,

        confirmation: {
          type: "redirect",
          return_url: `https://t.me/${conf.BOT_TAG}`,
        },

        description: `Оплата доступа Family на ${amount} руб.`,

        receipt: createReceipt(
          amount,
          email,
          "Оплата доступа Family",
        ),

        metadata: {
          chat_id,
          isAutoPay,
        },
      },
      {
        auth,
        headers: headers(idempotenceKey),
      },
    );

    return {
      success: true,
      payment: response.data,
      message: "Платеж успешно создан.",
    };
  } catch (error: any) {
    console.error(
      "YooKassa create_pay:",
      error.response?.data || error.message,
    );

    return {
      success: false,
      payment: null,
      message:
        error.response?.data?.description ||
        "Не удалось создать платеж.",
    };
  }
};


export const create_auto_pay = async (
  amount: number,
  chat_id: number,
  payment_method_id: string,
  idempotenceKey: string,
  email: string,
): Promise<CreatePayResult> => {
  try {
    const response = await axios.post(
      `${API}/payments`,
      {
        amount: {
          value: amount.toFixed(2),
          currency: "RUB",
        },

        capture: true,

        payment_method_id,

        description: `Автопродление Family на ${amount} руб.`,

        receipt: createReceipt(
          amount,
          email,
          "Автоматическое продление доступа Family",
        ),

        metadata: {
          chat_id,
          isAutoPay: true,
        },
      },
      {
        auth,
        headers: headers(idempotenceKey),
      },
    );

    return {
      success: true,
      payment: response.data,
      message: "Автоплатеж создан.",
    };
  } catch (error: any) {
    console.error(
      "YooKassa create_auto_pay:",
      error.response?.data || error.message,
    );

    return {
      success: false,
      payment: null,
      message:
        error.response?.data?.description ||
        "Ошибка автоматического списания.",
    };
  }
};

export const get_payment = async (
  payment_id: string,
): Promise<PaymentData> => {
  const response = await axios.get(
    `${API}/payments/${payment_id}`,
    { auth },
  );

  return response.data;
};
export const generateIdempotenceKey = () => uuidv4();
