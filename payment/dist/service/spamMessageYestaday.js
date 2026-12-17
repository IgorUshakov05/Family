"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messageAboutPayTomorrow = void 0;
const messages_1 = require("../bot/messages");
const sendMessage_1 = require("../bot/sendMessage");
const PaymentMethod_request_1 = require("../database/Request/PaymentMethod.request");
const getPrice = (familySize) => {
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
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const TIMEOUT_BETWEEN_MESSAGES = 500;
const messageAboutPayTomorrow = async () => {
    try {
        const users = await (0, PaymentMethod_request_1.getPayWithFamily)(PaymentMethod_request_1.PaymentDay.TOMORROW);
        if (users.length === 0) {
            console.log("[messageAboutPayToday] Нет пользователей для рассылки");
            return;
        }
        console.log(`[messageAboutPayToday] Начало рассылки: ${users.length} пользователей`);
        for (const user of users) {
            const chatId = user.user?.chat_id;
            console.log(user);
            if (!chatId) {
                console.warn("[messageAboutPayToday] Пропущен пользователь без chat_id:", user);
                continue;
            }
            try {
                const amount = getPrice(user.familySize);
                await (0, sendMessage_1.sendMessage)((0, messages_1.message_renew_tomorrow)(amount), chatId);
                console.log(`[messageAboutPayTomorrow] ✅ Отправлено: chat_id=${chatId}, сумма=${amount} ₽`);
            }
            catch (error) {
                console.error(`[messageAboutPayTomorrow] ❌ Ошибка отправки chat_id=${chatId}:`, error);
            }
            await sleep(TIMEOUT_BETWEEN_MESSAGES);
        }
        console.log("[messageAboutPayTomorrow] Рассылка завершена");
    }
    catch (error) {
        console.error("[messageAboutPayTomorrow] Ошибка получения пользователей:", error);
    }
};
exports.messageAboutPayTomorrow = messageAboutPayTomorrow;
//# sourceMappingURL=spamMessageYestaday.js.map