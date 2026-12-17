import { Markup, Scenes } from "telegraf";

import {
  toggle_auto_payment,
  find_payment_method,
} from "../../database/Request/PaymentMethod.request.js";

import { markup_manage_auto_pay, markup_start } from "../markups/markaps.js";

export const autoPaymentScene = new Scenes.WizardScene<Scenes.WizardContext>(
  "auto_pay_manage",

  // Шаг 1 — отображение текущего статуса
  async (ctx) => {
    const chat_id = ctx.from?.id;

    if (!chat_id) {
      await ctx.reply("❌ Не удалось определить Telegram ID.");
      return ctx.scene.leave();
    }

    const result = await find_payment_method({ chat_id });

    if (!result.success || !result.payment_method) {
      await ctx.reply(
        result.success
          ? "❌ Сохранённый способ оплаты не найден."
          : `❌ ${result.message}`,
      );

      return ctx.scene.leave();
    }

    const saved = result.payment_method.saved;

    await ctx.reply(
      `
💳 <b>Управление автоплатежом</b>

${saved ? "🟢 Автоплатёж включён" : "🔴 Автоплатёж отключён"}

${
  saved
    ? "Оплата будет автоматически списываться с сохранённого способа оплаты."
    : "Автоматическое списание отключено. Вам потребуется самостоятельно продлевать подписку."
}
      `.trim(),
      {
        parse_mode: "HTML",
        ...markup_manage_auto_pay(saved),
      },
    );

    return ctx.scene.leave();
  },
  async (ctx) => {
    if (!ctx.callbackQuery || !("data" in ctx.callbackQuery)) {
      return;
    }

    const action = ctx.callbackQuery.data;

    if (action !== "enable" && action !== "disable") {
      return;
    }

    const chat_id = ctx.from?.id;

    if (!chat_id) {
      await ctx.answerCbQuery("Пользователь не найден", {
        show_alert: true,
      });
      return;
    }

    const status = action === "enable";

    const result = await toggle_auto_payment({
      chat_id,
      status,
    });

    if (!result.success) {
      await ctx.answerCbQuery(result.message, {
        show_alert: true,
      });
      return;
    }

    await ctx.answerCbQuery(
      status ? "Автоплатёж включён" : "Автоплатёж отключён",
    );

    await ctx.editMessageText(
      `💳 <b>Управление автоплатежом</b>

${status ? "🟢 Автоплатёж включён" : "🔴 Автоплатёж отключён"}`,
      {
        parse_mode: "HTML",
        ...markup_manage_auto_pay(status),
      },
    );
  },
);

export default autoPaymentScene;
