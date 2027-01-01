import { Markup, Scenes } from "telegraf";
import {
  CreateUser,
  FindUserToLogin,
} from "../../database/Request/User.request.js";
import { markup_start } from "../markups/markaps.js";
import { ComeToFamily } from "../../database/Request/Family.request.js";

export const registrationWizard = new Scenes.WizardScene<Scenes.WizardContext>(
  "registration",
  // Шаг 1. Проверяем пользователя
  async (ctx: any) => {
    const id = ctx.from?.id;

    if (!id) {
      await ctx.reply("❌ Не удалось определить ваш Telegram ID.");
      return ctx.scene.leave();
    }

    const user = await FindUserToLogin(id);
    console.log(user);

    const { action, user_id } = ctx.scene.state as {
      action?: "invite" | null;
      user_id?: string | null;
    };
    if (action === "invite" && user_id && user.success) {
      let invite = await ComeToFamily(user_id, user.data.id);
      console.log(invite);

      if (!invite.success) {
        await ctx.reply(invite.message);
        return ctx.scene.leave();
      }

      const newMemberName =
        [user.data.name, user.data.surname].filter(Boolean).join(" ") ||
        "Новый участник";

      const messageText = `👋 В семью вступил новый участник: ${newMemberName}`;

      // Отправляем всем, кроме текущего пользователя
      const currentChatId = ctx.chat?.id;

      for (const chatId of invite.chatIds) {
        if (String(chatId) === String(currentChatId)) continue; // пропускаем текущего

        try {
          await ctx.telegram.sendMessage(chatId, messageText);
        } catch (err) {
          console.error(
            `Не удалось отправить сообщение chat_id=${chatId}:`,
            err,
          );
        }
      }

      await ctx.reply(invite.message);
      return ctx.scene.leave();
    }

    if (user.success) {
      await ctx.reply(`👋 <b>С возвращением!</b>\n\n${user.message}`, {
        parse_mode: "HTML",
        ...markup_start,
      });

      return ctx.scene.leave();
    }

    await ctx.reply(
      `👋 <b>Добро пожаловать!</b>\n\n` +
        `Для начала работы необходимо создать аккаунт.\n\n` +
        `🔐 <b>Шаг 1 из 2 — Логин</b>\n\n` +
        `Придумайте логин, который будете использовать в приложении.\n\n` +
        `Требования:\n` +
        `• От 6 до 24 символов\n` +
        `• Только английские буквы и цифры\n` +
        `• Без пробелов и специальных символов\n\n` +
        `✍️ Отправьте ваш логин:`,
      { parse_mode: "HTML", ...Markup.removeKeyboard() },
    );

    return ctx.wizard.next();
  },

  // Шаг 2. Получаем логин
  async (ctx: any) => {
    if (!ctx.message || !("text" in ctx.message)) {
      return ctx.reply("⚠️ Пожалуйста, отправьте логин текстовым сообщением.");
    }
    const login = ctx.message.text.trim();

    const loginRegex = /^[a-zA-Z0-9!@#$%^&*()_\-+=.,]{6,24}$/;

    if (!loginRegex.test(login)) {
      return ctx.reply(
        `❌ <b>Некорректный логин!</b>\n\n` +
          `Логин должен содержать от 6 до 24 символов ` +
          `и состоять только из английских букв и цифр.\n\n` +
          `Пример: <code>OnlyTrapShit</code>\n\n` +
          `Попробуйте ещё раз:`,
        { parse_mode: "HTML" },
      );
    }

    ctx.wizard.state.login = login;

    await ctx.reply(
      `✅ <b>Логин принят!</b>\n\n` +
        `🔐 <b>Шаг 2 из 2 — Пароль</b>\n\n` +
        `Придумайте надёжный пароль.\n\n` +
        `Требования:\n` +
        `• От 8 до 24 символов\n` +
        `• Только английские буквы и цифры\n` +
        `• Без пробелов и специальных символов\n\n` +
        `🔒 <b>Важно:</b> сообщение с паролем будет автоматически удалено после отправки.\n\n` +
        `✍️ Отправьте ваш пароль:`,
      { parse_mode: "HTML" },
    );

    return ctx.wizard.next();
  },

  // Шаг 3. Получаем пароль и создаём аккаунт
  async (ctx: any) => {
    if (!ctx.message || !("text" in ctx.message)) {
      return ctx.reply("⚠️ Пожалуйста, отправьте пароль текстовым сообщением.");
    }

    const passwordMessageId = ctx.message.message_id;
    const password = ctx.message.text;

    // Удаляем сообщение с паролем
    try {
      await ctx.deleteMessage(passwordMessageId);
    } catch (error) {
      console.error("Password message deletion error:", error);
    }

    const passwordRegex = /^[a-zA-Z0-9!@#$%^&*()_\-+=.,]{8,24}$/;

    if (!passwordRegex.test(password)) {
      await ctx.reply(
        `❌ <b>Некорректный пароль!</b>\n\n` +
          `Пароль должен содержать от 8 до 24 символов ` +
          `и состоять только из английских букв и цифр.\n\n` +
          `Попробуйте отправить другой пароль:`,
        { parse_mode: "HTML" },
      );

      return;
    }

    const login = (ctx.wizard.state as { login: string }).login;
    const user = ctx.from;

    if (!user) {
      await ctx.reply("❌ Не удалось определить пользователя.");
      return ctx.scene.leave();
    }
    const photos = await ctx.telegram.getUserProfilePhotos(ctx.from.id, 0, 1);

    let avatar: string | null = null;

    if (photos.total_count > 0) {
      avatar = photos.photos[0][0].file_id;
    }

    console.log(avatar);
    try {
      const result = await CreateUser({
        login,
        avatar,
        password,
        surname: user.last_name ?? "",
        name: user.first_name || "",
        chat_id: ctx.chat.id,
        user_id_telegram: String(user.username),
      });

      if (!result.success) {
        await ctx.reply(
          `❌ <b>Не удалось создать аккаунт</b>\n\n${result.message}`,
          { parse_mode: "HTML" },
        );

        return ctx.scene.leave();
      }

      await ctx.reply(
        `🎉 <b>Регистрация успешно завершена!</b>\n\n` +
          `Ваш аккаунт создан.\n\n` +
          `👤 Логин: <code>${login}</code>\n` +
          `🔒 Пароль: <i>скрыт в целях безопасности</i>\n\n` +
          `Теперь вы можете войти в приложение, используя свои данные.\n\n` +
          `🚀 Приятного использования!`,
        {
          parse_mode: "HTML",

          ...markup_start,
        },
      );

      const { action, user_id } = ctx.scene.state as {
        action?: "invite" | null;
        user_id?: string | null;
      };
      if (action === "invite" && user_id && result.success) {
        let invite = await ComeToFamily(user_id, result.user.id);
        console.log(invite);

        if (!invite.success) {
          await ctx.reply(invite.message);
          return ctx.scene.leave();
        }

        const newMemberName =
          [result.user.name, result.user.surname].filter(Boolean).join(" ") ||
          "Новый участник";

        const messageText = `👋 В семью вступил новый участник: ${newMemberName}`;

        // Отправляем всем, кроме текущего пользователя
        const currentChatId = ctx.chat?.id;

        for (const chatId of invite.chatIds) {
          if (String(chatId) === String(currentChatId)) continue;

          try {
            await ctx.telegram.sendMessage(chatId, messageText);
          } catch (err) {
            console.error(
              `Не удалось отправить сообщение chat_id=${chatId}:`,
              err,
            );
          }
        }

        await ctx.reply(invite.message);
        return ctx.scene.leave();
      }

      return ctx.scene.leave();
    } catch (error) {
      console.error("Registration error:", error);

      await ctx.reply(
        "❌ <b>Произошла ошибка при регистрации.</b>\n\nПопробуйте позже.",
        { parse_mode: "HTML" },
      );

      return ctx.scene.leave();
    }
  },
);

export default registrationWizard;
