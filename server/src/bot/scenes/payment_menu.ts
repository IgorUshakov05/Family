import { Scenes } from "telegraf";
import dayjs from "dayjs";
import "dayjs/locale/ru.js";

import { FindUserToLogin } from "../../database/Request/User.request.js";
import { FindUSerFamily } from "../../database/Request/Family.request.js";
import { find_payment_method } from "../../database/Request/PaymentMethod.request.js";
import { find_payment } from "../../database/Request/Payment.request.js";
import {
  markup_payment_menu_not_pay,
  markup_payment_menu_with_pay,
} from "../markups/markaps.js";
import { IPayment } from "../../types/PaymentShcema.js";

dayjs.locale("ru");

const getFamilyPrice = (members: number): number => {
  if (members >= 3) return 300;
  if (members === 2) return 350;
  return 400;
};

const formatDate = (date: Date | string | null | undefined) => {
  if (!date) return "Не указана";
  return dayjs(date).format("DD.MM.YYYY");
};

type PaymentDoc = IPayment & {
  createdAt: Date;
  amount: number;
  paid: boolean;
};

function isPaymentDoc(x: unknown): x is PaymentDoc {
  return (
    !!x &&
    typeof x === "object" &&
    "paid" in x &&
    "amount" in x &&
    "createdAt" in x
  );
}

export const paymentSceneWizard = new Scenes.WizardScene<Scenes.WizardContext>(
  "payment_menu",

  async (ctx) => {
    const telegramId = ctx.from?.id;

    if (!telegramId) {
      await ctx.reply("❌ Не удалось определить ваш Telegram ID.");
      return ctx.scene.leave();
    }

    try {
      // 1. Пользователь
      const user = await FindUserToLogin(telegramId);

      if (!user.success) {
        await ctx.reply("❌ Не удалось найти ваш аккаунт.");
        return ctx.scene.leave();
      }

      // 2. Семья
      const inFamily = await FindUSerFamily(user.data.id);
      const members = inFamily.success
        ? (inFamily.family?.users_id.length ?? 1)
        : 1;

      // 3. Стоимость
      const amount = getFamilyPrice(members);

      // 4. Способ оплаты
      const paymentMethod = await find_payment_method({ chat_id: telegramId });

      if (!paymentMethod.success) {
        await ctx.reply(`❌ ${paymentMethod.message}`);
        return ctx.scene.leave();
      }

      const pm = paymentMethod.payment_method;

      // 5. Платёж (если есть способ оплаты)
      const rawPayment = pm
        ? await find_payment({ payment_method_id: pm.payment_method_id })
        : null;

      const payment = isPaymentDoc(rawPayment) ? rawPayment : null;
      const hasPayment = Boolean(payment?.paid);

      let message = "";

      if (hasPayment && payment) {
        const lastPaymentDate = formatDate(payment.createdAt);
        const nextPaymentDate = formatDate(pm?.next_payment_date);
        const saved = pm?.saved ?? false;

        message = `
💳 <b>Управление подпиской</b>

<blockquote>${saved ? "🟢 Автоплатёж включён" : "🔴 Автоплатёж отключён"}</blockquote>

👨‍👩‍👧 <b>Семья:</b> ${members} ${members === 1 ? "участник" : "участника"}

💰 <b>Следующий платёж:</b> ${amount} ₽
📅 <b>Следующее списание:</b> ${nextPaymentDate}

🧾 <b>Последняя оплата:</b>
📅 ${lastPaymentDate}
💵 ${payment.amount} ₽

${
  saved
    ? "<i>Оплата будет списываться автоматически с сохранённого способа оплаты.</i>"
    : "<i>Автоматическое списание отключено. Вам потребуется самостоятельно продлевать подписку. Рекомендуем подключить автоплатёж, чтобы не потерять доступ к сервису.</i>"
}
          `.trim();
      } else {
        message = `
💳 <b>Управление подпиской</b>

<blockquote>🔴 Подписка ещё не оплачена</blockquote>

👨‍👩‍👧 <b>Семья:</b> ${members} ${members === 1 ? "участник" : "участника"}

💰 <b>Стоимость подписки:</b> ${amount} ₽

У вас пока нет успешных платежей.

Оплатите подписку, чтобы получить доступ ко всем возможностям сервиса.
          `.trim();
      }

      const keyboard = hasPayment
        ? markup_payment_menu_with_pay
        : markup_payment_menu_not_pay;

      await ctx.reply(message, {
        parse_mode: "HTML",
        ...keyboard,
      });

      return ctx.scene.leave();
    } catch (error) {
      console.error("Payment menu error:", error);

      await ctx.reply(
        "❌ Не удалось загрузить информацию о подписке. Попробуйте позже.",
      );

      return ctx.scene.leave();
    }
  },
);

export default paymentSceneWizard;