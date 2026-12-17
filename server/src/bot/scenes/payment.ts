import { Markup, Scenes } from "telegraf";

import { FindUserToLogin } from "../../database/Request/User.request.js";
import { FindUSerFamily } from "../../database/Request/Family.request.js";
import { create_pay } from "../../payment/payments.methods.js";

const BOT_USERNAME = "FamilyTunnelBot";
const MAX_FAMILY_MEMBERS = 3;

interface PaymentWizardState {
  amount?: number;
  members?: number;
  userId?: string;
}

const getFamilyPrice = (members: number): number => {
  if (members >= 3) return 300;
  if (members === 2) return 350;

  return 400;
};

const getFamilyMessage = (members: number, amount: number): string => {
  if (members <= 1) {
    return (
      "💳 <b>К оплате: 400 ₽</b>\n\n" +
      "👥 Пригласите участников — платите меньше:\n" +
      "• 2 человека → 350 ₽/чел\n" +
      "• 3 человека → 300 ₽/чел"
    );
  }

  if (members === 2) {
    return (
      "💳 <b>К оплате: 350 ₽</b>\n\n" +
      "🎉 Ваша скидка: 12,5%\n" +
      "(400 → 350 ₽)\n\n" +
      "Чтобы платить 300 ₽, добавьте ещё одного участника:\n" +
      "• 3 человека → 300 ₽/чел (скидка 25%)"
    );
  }

  return (
    "🎉 <b>Поздравляем!</b>\n\n" +
    "Ваша скидка: 25%\n" +
    "(400 → 300 ₽)\n\n" +
    "💳 <b>К оплате: 300 ₽</b>\n" +
    "👥 Семья укомплектована (3/3)"
  );
};

const createInviteLink = (userId: string): string => {
  return `https://t.me/${BOT_USERNAME}?start=invite_userId=${userId}`;
};

export const paymentWizard = new Scenes.WizardScene<Scenes.WizardContext>(
  "payment",

  // ==========================================

  async (ctx: any) => {
    const telegramId = ctx.from?.id;

    if (!telegramId) {
      await ctx.reply("❌ Не удалось определить ваш Telegram ID.");
      return ctx.scene.leave();
    }

    try {
      const user = await FindUserToLogin(telegramId);

      if (!user.success) {
        await ctx.reply(
          "❌ Не удалось найти ваш аккаунт.\n\n" +
            "Попробуйте запустить бота заново или обратитесь в поддержку.",
        );

        return ctx.scene.leave();
      }

      const inFamily = await FindUSerFamily(user.data.id);

      const members = inFamily.success
        ? (inFamily.family?.users_id.length ?? 1)
        : 1;

      const amount = getFamilyPrice(members);

      ctx.wizard.state.amount = amount;
      ctx.wizard.state.members = members;
      ctx.wizard.state.userId = user.data.id;

      const message = getFamilyMessage(members, amount);

      const keyboard = Markup.inlineKeyboard([
        [Markup.button.callback("💳 Перейти к оплате", "payment_confirm")],
        ...(members < MAX_FAMILY_MEMBERS
          ? [
              [
                Markup.button.callback(
                  "👥 Добавить участника",
                  "invite_user_in_famoly",
                ),
              ],
            ]
          : []),
        [Markup.button.callback("❌ Отменить покупку", "payment_cancel")],
      ]);

      await ctx.reply(message, {
        parse_mode: "HTML",
        ...keyboard,
      });

      return ctx.wizard.next();
    } catch (error) {
      console.error("Payment wizard error:", error);

      await ctx.reply(
        "⚠️ Произошла ошибка при оформлении покупки. Попробуйте позже.",
      );

      return ctx.scene.leave();
    }
  },

  // ==========================================
  // ШАГ 2. ОБРАБОТКА ДЕЙСТВИЙ
  // ==========================================

  async (ctx: any) => {
    if (!ctx.callbackQuery || !("data" in ctx.callbackQuery)) {
      return;
    }

    const action = ctx.callbackQuery.data;

    // ========================================
    // ОТМЕНА ПОКУПКИ
    // ========================================

    if (action === "payment_cancel") {
      await ctx.answerCbQuery("Покупка отменена");

      await ctx.editMessageText(
        "❌ <b>Покупка отменена</b>\n\n" +
          "Вы всегда можете вернуться и оформить покупку позже. 💙",
        { parse_mode: "HTML" },
      );

      return ctx.scene.leave();
    }

    // ========================================
    // ПРИГЛАШЕНИЕ УЧАСТНИКА
    // ========================================

    if (action === "invite_user_in_famoly") {
      await ctx.answerCbQuery("Создаём ссылку приглашения...");

      try {
        const userId = ctx.wizard.state.userId as string;

        if (!userId) {
          throw new Error("User ID not found");
        }

        // Повторно проверяем семейный состав
        const inFamily = await FindUSerFamily(userId);

        const members = inFamily.success
          ? (inFamily.family?.users_id.length ?? 1)
          : 1;

        if (members >= MAX_FAMILY_MEMBERS) {
          await ctx.reply(
            "⚠️ Ваша семья уже заполнена (3/3).\n\n" +
              "Больше участников добавить нельзя.",
          );

          return;
        }

        const inviteLink = createInviteLink(userId);

        await ctx.reply(
          "👥 <b>Приглашение в семью</b>\n\n" +
            "Отправьте эту ссылку человеку, которого хотите пригласить:\n\n" +
            `🔗 ${inviteLink}\n\n` +
            "После перехода по ссылке пользователь сможет присоединиться к вашей семье.\n\n" +
            "💙 Чем больше семья — тем дешевле подписка!",
          {
            parse_mode: "HTML",
          },
        );
        return ctx.scene.leave();
      } catch (error) {
        console.error("Invite error:", error);

        await ctx.reply("❌ Не удалось создать ссылку приглашения.");
      }

      return;
    }

    if (action === "payment_confirm") {
      await ctx.answerCbQuery("Создаём ссылку на оплату...");

      const amount = ctx.wizard.state.amount as number;

      await ctx.editMessageText(
        "⏳ <b>Подготавливаем оплату</b>\n\n" +
          `Сумма к оплате: <b>${amount} ₽</b>\n\n` +
          "Создаём безопасную ссылку для оплаты. Пожалуйста, подождите.",
        { parse_mode: "HTML" },
      );

      try {
        const telegramId = ctx.from?.id;

        if (!telegramId) {
          throw new Error("Telegram ID not found");
        }

        const user = await FindUserToLogin(telegramId);

        if (!user.success) {
          throw new Error("User not found");
        }

        // Повторно проверяем семейный состав
        const inFamily = await FindUSerFamily(user.data.id);

        const members = inFamily.success
          ? (inFamily.family?.users_id.length ?? 1)
          : 1;

        const currentAmount = getFamilyPrice(members);

        // Проверяем актуальность стоимости
        if (currentAmount !== amount) {
          await ctx.reply(
            "⚠️ <b>Стоимость изменилась</b>\n\n" +
              "Состав семьи изменился после создания заказа.\n\n" +
              `Текущая стоимость: <b>${currentAmount} ₽</b>\n\n` +
              "Пожалуйста, начните оформление заново.",
            { parse_mode: "HTML" },
          );

          return ctx.scene.leave();
        }

        const paymentUrl = await create_pay(
          amount,
          user.data.chat_id,
          false,
          "igorushakov005@gmail.com",
        );
        if (!paymentUrl.success) {
          throw Error("Ошибка при создании оплаты");
        }
        await ctx.reply(
          "💳 <b>Ваш заказ готов!</b>\n\n" +
            "📦 <b>Покупка:</b> Доступ Family\n" +
            `💰 <b>К оплате:</b> ${amount} ₽\n\n` +
            "Нажмите кнопку ниже, чтобы перейти к оплате.\n\n" +
            "🔐 После подтверждения платежа доступ будет автоматически активирован в вашем аккаунте.\n\n" +
            "Спасибо, что выбираете Family! 💙",
          {
            parse_mode: "HTML",
            ...Markup.inlineKeyboard([
              [
                Markup.button.url(
                  `💳 Оплатить заказ ${amount} ₽`,
                  paymentUrl.payment?.confirmation.confirmation_url,
                ),
              ],
            ]),
          },
        );
      } catch (error) {
        console.error("Create payment error:", error);

        await ctx.reply(
          "❌ <b>Не удалось создать заказ</b>\n\n" +
            "При подготовке оплаты произошла ошибка.\n\n" +
            "Попробуйте повторить попытку немного позже.",
          { parse_mode: "HTML" },
        );
      }

      return ctx.scene.leave();
    }
  },
);

// ==========================================
// СОЗДАНИЕ ПЛАТЁЖНОЙ ССЫЛКИ
// ==========================================

export default paymentWizard;
