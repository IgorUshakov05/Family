import { Scenes, Markup } from "telegraf";

import { FindUserToLogin } from "../../database/Request/User.request.js";

import {
  FindUSerFamily,
  DeleteFromFamily,
} from "../../database/Request/Family.request.js";
import conf from "../../conf/conf.js";
import { markup_family, markup_family_leave, markup_payment_menu_with_pay } from "../markups/markaps.js";

const BOT_USERNAME = conf.BOT_TAG;

const getFamilyText = (family: any) => {
  const members = family.users_id;

  const membersList = members
    .map((member: any, index: number) => {
      const name = [member.name, member.surname]
        .filter(Boolean)
        .join(" ");

      return `${index + 1}. ${name || "Пользователь"}`;
    })
    .join("\n");

  return (
    "👨‍👩‍👧‍👦 <b>Ваша семья Family VPN</b>\n\n" +
    `👥 Участников: ${members.length}/3\n` +
    `🟢 Свободных мест: ${3 - members.length}\n\n` +
    "<b>Состав семьи:</b>\n" +
    `${membersList}\n\n` +
    "Приглашайте близких, чтобы они могли пользоваться Family VPN вместе с вами."
  );
};


async function showFamily(ctx: Scenes.WizardContext) {
  const telegramId = ctx.from?.id;

  if (!telegramId) {
    await ctx.reply("❌ Не удалось определить ваш Telegram ID.");
    return;
  }

  try {
    const user = await FindUserToLogin(telegramId);

    if (!user.success) {
      await ctx.reply("❌ Не удалось найти ваш аккаунт.");
      return;
    }

    const result = await FindUSerFamily(user.data.id);

    if (!result.success) {
      await ctx.reply(`❌ ${result.message}`);
      return;
    }

    // Пользователь не состоит в семье
    if (!result.family) {
      await ctx.reply(
        "👨‍👩‍👧‍👦 <b>Семья Family VPN</b>\n\n" +
          "Вы пока не состоите в семейной группе.\n\n" +
          "Пригласите близкого человека по специальной ссылке. " +
          "После перехода по ней семейная группа будет создана автоматически.",
        {
          parse_mode: "HTML",
          ...markup_family(false),
        },
      );

      return;
    }

    // Пользователь состоит в семье
    await ctx.reply(
      getFamilyText(result.family),
      {
        parse_mode: "HTML",
        ...markup_family(true),
      },
    );
  } catch (error) {
    console.error("Family scene error:", error);

    await ctx.reply("❌ Не удалось загрузить информацию о семье.");
  }
}

// ======================================
// СЦЕНА
// ======================================

export const familySceneWizard =
  new Scenes.WizardScene<Scenes.WizardContext>(
    "family",

    async (ctx) => {
      await showFamily(ctx);
    },
  );

// ======================================
// ОБНОВЛЕНИЕ
// ======================================

familySceneWizard.hears("🔄 Обновить", async (ctx) => {
  await showFamily(ctx);
});

// ======================================
// СОЗДАНИЕ ПРИГЛАШЕНИЯ
// ======================================

familySceneWizard.hears(
  ["🔗 Пригласить участника", "🔗 Создать приглашение"],
  async (ctx) => {
    try {
      const user = await FindUserToLogin(ctx.from.id);

      if (!user.success) {
        return ctx.reply("❌ Не удалось найти ваш аккаунт.");
      }

      const result = await FindUSerFamily(user.data.id);

      if (!result.success) {
        return ctx.reply(`❌ ${result.message}`);
      }

      if (result.family && result.family.users_id.length >= 3) {
        return ctx.reply(
          "❌ В вашей семье уже максимальное количество участников (3/3).",
        );
      }

      const inviteLink =
        `https://t.me/${BOT_USERNAME}?start=invite_userId=${user.data.id}`;

      await ctx.reply(
        "🔗 <b>Приглашение в Family VPN</b>\n\n" +
          "Отправьте эту ссылку человеку, которого хотите пригласить:\n\n" +
          `<code>${inviteLink}</code>\n\n` +
          "После перехода по ссылке и подтверждения приглашения семейная группа будет создана или обновлена.",
        {
          parse_mode: "HTML",
          ...Markup.inlineKeyboard([
            [
              Markup.button.url(
                "📨 Поделиться приглашением",
                `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}`,
              ),
            ],
          ]),
        },
      );
    } catch (error) {
      console.error("Family invite error:", error);

      await ctx.reply("❌ Не удалось создать приглашение.");
    }
  },
);

// ======================================
// ВЫХОД ИЗ СЕМЬИ
// ======================================

familySceneWizard.hears("🚪 Покинуть семью", async (ctx) => {
  try {
    const user = await FindUserToLogin(ctx.from.id);

    if (!user.success) {
      return ctx.reply("❌ Не удалось найти ваш аккаунт.");
    }

    const result = await FindUSerFamily(user.data.id);

    if (!result.success || !result.family) {
      return ctx.reply("❌ Вы не состоите в семейной группе.");
    }

    await ctx.reply(
      "⚠️ <b>Выход из семьи</b>\n\n" +
        "Вы действительно хотите покинуть семейную группу?\n\n" +
        "Остальные участники продолжат пользоваться семьёй.\n\n" +
        "Стоимость подписки будет пересчитана со следующего расчётного периода.",
      {
        parse_mode: "HTML",
        ...markup_family_leave,
      },
    );
  } catch (error) {
    console.error("Family leave error:", error);

    await ctx.reply("❌ Не удалось выполнить операцию.");
  }
});

// ======================================
// ОТМЕНА ВЫХОДА
// ======================================

familySceneWizard.action(
  "family_leave_cancel",
  async (ctx) => {
    await ctx.answerCbQuery("Выход отменён.");

    await ctx.deleteMessage().catch(() => null);
  },
);

// ======================================
// ПОДТВЕРЖДЕНИЕ ВЫХОДА
// ======================================

familySceneWizard.action(
  "family_leave_confirm",
  async (ctx) => {
    await ctx.answerCbQuery();

    try {
      const user = await FindUserToLogin(ctx.from.id);

      if (!user.success) {
        return ctx.reply("❌ Не удалось найти ваш аккаунт.");
      }

      const result = await DeleteFromFamily(user.data.id);

      if (!result.success) {
        return ctx.reply(`❌ ${result.message}`);
      }

      await ctx.deleteMessage().catch(() => null);

      await ctx.reply(
        "✅ <b>Вы успешно покинули семью!</b>\n\n" +
          "Теперь вы не состоите в семейной группе.\n" +
          "Вы можете присоединиться к другой семье или создать новую.",
        {
          parse_mode: "HTML",
          ...markup_payment_menu_with_pay,
        },
      );
    } catch (error) {
      console.error("Family leave confirm error:", error);

      await ctx.reply("❌ Не удалось покинуть семью.");
    }
  },
);

familySceneWizard.hears("🏠 Главное меню", async (ctx) => {
  await ctx.scene.leave();

  await ctx.reply(
    "Выберете действие: ",
    markup_payment_menu_with_pay,
  );
});

export default familySceneWizard;