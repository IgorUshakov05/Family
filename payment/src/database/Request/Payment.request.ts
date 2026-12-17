import { IPayment, Payment } from "../Schema/PaymentSchema.js";
import User from "../Schema/UserSchema.js";

export const create_payment = async ({
  chat_id,
  amount,
  paid,
  payment_method_id,
  isAuto,
  status,
}: { chat_id: number } & Omit<IPayment, "id" | "userId" | "createdAt">) => {
  try {
    const user = await User.findOne({ chat_id });
    if (!user) {
      return { success: false, message: "Пользователь не найден" };
    }

    const new_payment = await Payment.create({
      userId: user._id,
      payment_method_id,
      status,
      paid,
      isAuto,
      createdAt: new Date(),
      amount,
    });

    return {
      success: true,
      message: "Платёж успешно создан",
      payment: new_payment,
    };
  } catch (error: any) {
    console.error("Ошибка при создании платежа:", error);
    return {
      success: false,
      message: error.message || "Ошибка при создании платежа",
    };
  }
};

export const find_payment = async ({
  payment_method_id,
}: {
  payment_method_id: string;
}) => {
  try {
    const payment = await Payment.findOne({ payment_method_id });
    return payment;
  } catch (error: any) {
    console.error("Ошибка при создании платежа:", error);
    return {
      success: false,
      message: error.message || "Ошибка при создании платежа",
    };
  }
};
