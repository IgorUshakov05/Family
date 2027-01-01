import { message_subscription_deleted } from "../bot/messages";
import { sendMessage } from "../bot/sendMessage";
import { remove_keys } from "../database/Request/AccessKey.request";
import {
  getPayWithFamily,
  PaymentDay,
} from "../database/Request/PaymentMethod.request";
import { removeUserKeyFromServer } from "./removeUserKeysOfServer";

/** Цена подписки в зависимости от размера семьи */
const getPrice = (familySize: number): number => {
  switch (familySize) {
    case 1:
      return 400;
    case 2:
      return 350;
    case 3:
      return 300;
    default:
      return 300;
  }
};

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const TIMEOUT_BETWEEN_MESSAGES = 500;

export const messageAboutPayToday = async (): Promise<void> => {
  try {
    const users = await getPayWithFamily(PaymentDay.TODAY);
    if (users.length === 0) {
      console.log("[messageAboutPayToday] Нет пользователей для рассылки");
      return;
    }

    console.log(
      `[messageAboutPayToday] Начало рассылки: ${users.length} пользователей`,
    );

    for (const user of users) {
      const chatId = user.user?.chat_id;

      console.log(user);
      if (!chatId) {
        console.warn(
          "[messageAboutPayToday] Пропущен пользователь без chat_id:",
          user,
        );
        continue;
      }

      try {
        const amount = getPrice(user.familySize);
        await sendMessage(message_subscription_deleted(), chatId);
        console.log(
          `[messageAboutPayToday] ✅ Отправлено: chat_id=${chatId}, сумма=${amount} ₽`,
        );
      } catch (error) {
        console.error(
          `[messageAboutPayToday] ❌ Ошибка отправки chat_id=${chatId}:`,
          error,
        );
      }

      await sleep(TIMEOUT_BETWEEN_MESSAGES);
    }
    console.log("[messageAboutPayToday] Рассылка завершена");
    const user_ids = users.map((user) => user.user._id);
    console.log(user_ids)
    const removeFromServer = await removeUserKeyFromServer(user_ids);
    console.log(removeFromServer, ' результат удаления с сервера');
    const deleted = await remove_keys(user_ids);
  } catch (error) {
    console.error(
      "[messageAboutPayToday] Ошибка получения пользователей:",
      error,
    );
  }
};
