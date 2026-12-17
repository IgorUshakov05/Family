"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.message_subscription_deleted = exports.message_renew_tomorrow = exports.message_auto_pay = void 0;
const message_auto_pay = (amount, isAuto) => {
    const successMessage = `✅ <b>Автоплатёж прошёл</b>\n\n💵 Сумма: ${amount} ₽`;
    const notAutoPay = `⚠️ <b>Автоплатёж не подключён</b>\n\nПодключите автоплатёж, чтобы не потерять доступ.\n💰 Стоимость: ${amount} ₽`;
    return isAuto ? successMessage : notAutoPay;
};
exports.message_auto_pay = message_auto_pay;
const formatAmount = (amount) => amount.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB' });
const message_renew_tomorrow = (amount) => {
    return `⚠️ <b>Не забудьте продлить</b>\n\n📅 Срок истекает завтра. Оплатите, чтобы не потерять доступ.\n💰 Сумма: ${formatAmount(amount)}`;
};
exports.message_renew_tomorrow = message_renew_tomorrow;
const message_subscription_deleted = () => {
    return `🚫 <b>Ваша подписка удалена</b>\n\n🔒 Доступ к сервису прекращён.\n🗑 Все активные ключи доступа удалены.\n\nЧтобы снова воспользоваться сервисом, оформите новую подписку.`;
};
exports.message_subscription_deleted = message_subscription_deleted;
//# sourceMappingURL=messages.js.map