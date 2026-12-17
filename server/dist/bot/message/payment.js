import { bot } from "../bot.js";
export const income_payment = (amount, next_payment_date, isAutoPay) => {
    return `
    ✅ <b>Оплата успешно произведена!</b>

Спасибо за оплату! 🎉

Ваш платёж успешно обработан, подписка активна.

💳 <b>Статус:</b> Оплачено
💰 <b>Сумма:</b> ${amount} ₽
📅 <b>Следующее списание:</b> ${next_payment_date}
${isAutoPay
        ? "<i>Оплата будет списываться автоматически</i>"
        : "<i>Автоматическое списание не подключено. Вам потребуется самостоятельно продлевать подписку. Рекомендуем подключить автооплату, чтобы не потерять доступ к сервису.</i>"}

Спасибо, что выбрали нас! ❤️`;
};
export const send_message = async (chat_id, message, keyboard) => {
    try {
        return await bot.telegram.sendMessage(chat_id, message, {
            parse_mode: "HTML",
            ...(keyboard && {
                reply_markup: keyboard.reply_markup,
            }),
        });
    }
    catch (error) {
        console.error("Telegram send message error:", error);
        return null;
    }
};
//# sourceMappingURL=payment.js.map