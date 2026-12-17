"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.messageAboutPayToday = void 0;
const messages_1 = require("../bot/messages");
const sendMessage_1 = require("../bot/sendMessage");
const AccessKey_request_1 = __importDefault(require("../database/Request/AccessKey.request"));
const PaymentMethod_request_1 = require("../database/Request/PaymentMethod.request");
/** Цена подписки в зависимости от размера семьи */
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
const messageAboutPayToday = async () => {
    try {
        const users = await (0, PaymentMethod_request_1.getPayWithFamily)(PaymentMethod_request_1.PaymentDay.TODAY);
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
                await (0, sendMessage_1.sendMessage)((0, messages_1.message_subscription_deleted)(), chatId);
                console.log(`[messageAboutPayToday] ✅ Отправлено: chat_id=${chatId}, сумма=${amount} ₽`);
            }
            catch (error) {
                console.error(`[messageAboutPayToday] ❌ Ошибка отправки chat_id=${chatId}:`, error);
            }
            await sleep(TIMEOUT_BETWEEN_MESSAGES);
        }
        console.log("[messageAboutPayToday] Рассылка завершена");
        const user_ids = users.map((user) => user.user._id);
        const deleted = await (0, AccessKey_request_1.default)(user_ids);
        console.log(`Удалено ключей: ${deleted}`);
    }
    catch (error) {
        console.error("[messageAboutPayToday] Ошибка получения пользователей:", error);
    }
};
exports.messageAboutPayToday = messageAboutPayToday;
//# sourceMappingURL=autoPay.js.map