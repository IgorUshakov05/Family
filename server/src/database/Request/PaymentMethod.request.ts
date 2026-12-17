import dayjs from "dayjs";
import {
  PaymentMethod,
  IPaymentMethod,
} from "../Schema/PaymentMethodSchema.js";
import User from "../Schema/UserSchema.js";
import { calculateDayForNextPay } from "../../service/date.service.js";
import paymentWizard from "../../bot/scenes/payment.js";

type CreatePaymentMethodData = Omit<
  IPaymentMethod,
  "user" | "createdAt" | "updatedAt" | "next_payment_date"
>;

export const create_payment_method = async ({
  chat_id,
  data,
}: {
  chat_id: number;
  data: CreatePaymentMethodData;
}) => {
  const user = await User.findOne({ chat_id }).select("_id");

  if (!user) {
    throw new Error("Пользователь не найден");
  }

  const payment_method = await PaymentMethod.findOneAndUpdate(
    {
      user: user._id,
    },
    {
      $set: {
        ...data,
        next_payment_date: dayjs().add(1, "month"),
      },
    },
    {
      returnDocument: "after",
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  return payment_method;
};

interface FindPaymentMethodParams {
  chat_id?: number;
  user_id?: string;
}

type FindPaymentMethodResult =
  | {
      success: true;
      payment_method: {
        saved: boolean;
        payment_method_id: string;
        daysLeft: number;
        next_payment_date: Date | null;
      } | null;
    }
  | {
      success: false;
      message: string;
    };

export const find_payment_method = async ({
  chat_id,
  user_id,
}: FindPaymentMethodParams): Promise<FindPaymentMethodResult> => {
  try {
    const query: any = {};
    if (chat_id) query.chat_id = chat_id;
    if (user_id) query._id = user_id;

    if (Object.keys(query).length === 0) {
      return {
        success: false,
        message: "Не передан идентификатор пользователя",
      };
    }

    const user = await User.findOne({
      $or: [
        ...(chat_id ? [{ chat_id }] : []),
        ...(user_id ? [{ id: user_id }] : []),
      ],
    })
      .select("_id")
      .lean();

    if (!user) {
      return {
        success: false,
        message: "Пользователь не найден",
      };
    }

    const payment_method = await PaymentMethod.findOne({
      user: user._id,
    })
      .select("saved payment_method_id next_payment_date")
      .lean();

    if (!payment_method) return { success: true, payment_method: null };
    const daysLeft = await calculateDayForNextPay(
      payment_method.next_payment_date,
    );

    // if (daysLeft <= 0) {
    //   return {
    //     success: false,
    //     message: "Обновите подписку",
    //   };
    // }

    return {
      success: true,
      payment_method: {
        saved: payment_method.saved,
        payment_method_id: payment_method.payment_method_id,
        daysLeft,
        next_payment_date: payment_method.next_payment_date,
      },
    };
  } catch (error) {
    console.error("Find payment method error:", error);

    return {
      success: false,
      message: "Не удалось получить способ оплаты",
    };
  }
};

interface ToggleAutoPaymentParams {
  chat_id: number;
  status: boolean;
}

type ToggleAutoPaymentResult =
  | {
      success: true;
      message: string;
      saved: boolean;
    }
  | {
      success: false;
      message: string;
    };

export const toggle_auto_payment = async ({
  chat_id,
  status,
}: ToggleAutoPaymentParams): Promise<ToggleAutoPaymentResult> => {
  try {
    const user = await User.findOne({ chat_id }).select("_id").lean();

    if (!user) {
      return {
        success: false,
        message: "Пользователь не найден",
      };
    }

    const payment_method = await PaymentMethod.findOneAndUpdate(
      {
        user: user._id,
        saved: !status,
      },
      {
        $set: { saved: status },
      },
      {
        returnDocument: "after",
      },
    );

    if (!payment_method) {
      return {
        success: false,
        message: status
          ? "Способ оплаты не найден или автоплатёж уже включён"
          : "Способ оплаты не найден или автоплатёж уже отключён",
      };
    }

    return {
      success: true,
      saved: payment_method.saved,
      message: status
        ? "Автоплатёж успешно включён"
        : "Автоплатёж успешно отключён",
    };
  } catch (error) {
    console.error("Toggle auto payment error:", error);

    return {
      success: false,
      message: "Не удалось изменить настройки автоплатежа",
    };
  }
};

interface DayLostUserParams {
  chat_id?: number;
  user_id?: string;
}

type DayLostUserResult =
  | {
      success: true;
      next_payment_date: Date | null;
    }
  | {
      success: false;
      message: string;
    };

export const day_lost_user = async ({
  chat_id,
  user_id,
}: DayLostUserParams): Promise<DayLostUserResult> => {
  try {
    // Строим запрос динамически, чтобы не искать по undefined
    const query: any = {};
    if (chat_id) query.chat_id = chat_id;
    if (user_id) query.id = user_id;

    if (Object.keys(query).length === 0) {
      return {
        success: false,
        message: "Не передан идентификатор пользователя",
      };
    }

    const user = await User.findOne(query).select("_id").lean();

    if (!user) {
      return {
        success: false,
        message: "Пользователь не найден",
      };
    }

    const payment_method = await PaymentMethod.findOne({
      user: user._id,
    })
      .select("next_payment_date")
      .lean();

    if (!payment_method || !payment_method.next_payment_date) {
      return {
        success: true,
        next_payment_date: null,
      };
    }

    return {
      success: true,
      next_payment_date: payment_method.next_payment_date,
    };
  } catch (error) {
    console.error("Day lost user error:", error);

    return {
      success: false,
      message: "Не удалось получить информацию о подписке",
    };
  }
};
