import { Telegraf } from "telegraf";

import { toggle_auto_payment } from "../../database/Request/PaymentMethod.request.js";

import { markup_manage_auto_pay, markup_start } from "../markups/markaps.js";
import { MyContext } from "../bot.js";

export const autoPaymentActions = (bot: Telegraf<MyContext>) => {
  bot.action("enable", async (ctx) => {
    await handleAutoPayment(ctx, true);
  });

  bot.action("disable", async (ctx) => {
    await handleAutoPayment(ctx, false);
  });
};

const handleAutoPayment = async (ctx: any, status: boolean) => {
  await ctx.answerCbQuery("Обрабатываем запрос...");

  try {
    const chat_id = ctx.from?.id;

    if (!chat_id) {
      return;
    }

    const result = await toggle_auto_payment({
      chat_id,
      status,
    });

    if (!result.success) {
      await ctx.reply(`❌ ${result.message}`);
      return;
    }

    await ctx.deleteMessage();
    await ctx.reply(
      status
        ? "🟢 Автоплатёж успешно включён."
        : "🔴 Автоплатёж успешно отключён.",
      markup_start,
    );
  } catch (error) {
    console.error("Auto payment action error:", error);
  }
};
