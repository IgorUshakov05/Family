import { Scenes, Markup } from "telegraf";

import { FindUserToLogin } from "../../database/Request/User.request.js";
import { day_lost_user } from "../../database/Request/PaymentMethod.request.js";
import { PrepareAcessKey } from "../../service/prepareKey.service.js";

export const iphoneUseSceneWizard =
  new Scenes.WizardScene<Scenes.WizardContext>(
    "use_iphone",

    async (ctx) => {
      const telegramId = ctx.from?.id;

      if (!telegramId) {
        await ctx.reply("❌ Не удалось определить ваш Telegram ID.");
        return ctx.scene.leave();
      }

      try {
        const user = await FindUserToLogin(telegramId);

        if (!user.success) {
          await ctx.reply("❌ Не удалось найти ваш аккаунт.");
          return ctx.scene.leave();
        }

        const daysLost = await day_lost_user({
          chat_id: user.data.chat_id,
        });

        if (!daysLost.success) {
          await ctx.reply(daysLost.message);
          return ctx.scene.leave();
        }

        const getKeyUser = await PrepareAcessKey(user.data.id);

        if (!getKeyUser.success) {
          await ctx.reply(getKeyUser.message);
          return ctx.scene.leave();
        }

        const clientUrl = "https://apps.apple.com/ru/app/v2rage/id6761075402";

        const message = `
🍎 *FAMILY VPN — ПОДКЛЮЧЕНИЕ НА IPHONE*

Для подключения VPN на вашем iPhone выполните несколько простых шагов.

*Шаг 1. Установите приложение*

Скачайте V2Rage из App Store по кнопке ниже.

*Шаг 2. Скопируйте ключ*

Ваш персональный ключ Family VPN находится ниже. Нажмите на него, чтобы скопировать.

*Шаг 3. Добавьте конфигурацию*

1. Откройте приложение V2Rage.
2. Нажмите кнопку добавления конфигурации. (+)
3. Выберите импорт из буфера обмена (Вставить).

*Шаг 4. Подключитесь*

1. Выберите добавленную конфигурацию.
2. Нажмите кнопку подключения.
3. Подтвердите запрос iOS на добавление VPN-конфигурации.

🎉 *Готово!*

Теперь ваше подключение Family VPN активно.

⚠️ *Важно:*
• Не передавайте свой ключ третьим лицам.
• Не удаляйте конфигурацию, если хотите продолжить пользоваться VPN.
• Если возникнут проблемы с подключением, обратитесь в техническую поддержку Family VPN.
`;

        await ctx.replyWithMarkdown(
          message,
          Markup.inlineKeyboard([
            [Markup.button.url("🍎 Скачать V2Rage", clientUrl)],
          ]),
        );

        await ctx.reply(
          `🔐 <b>Ваш персональный ключ Family VPN:</b>\n\n<code>${getKeyUser.key}</code>`,
          { parse_mode: "HTML" },
        );

        return ctx.scene.leave();
      } catch (e) {
        console.error("[iPhone Scene]", e);

        await ctx.reply(
          "❌ Произошла ошибка при подготовке подключения. Попробуйте позже или обратитесь в поддержку.",
        );

        return ctx.scene.leave();
      }
    },
  );

export default iphoneUseSceneWizard;
