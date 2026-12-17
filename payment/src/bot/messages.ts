export const message_auto_pay = (amount: number, isAuto: boolean): string => {
  const successMessage = `✅ <b>Автоплатёж прошёл</b>\n\n💵 Сумма: ${amount} ₽`;
  const notAutoPay = `⚠️ <b>Автоплатёж не подключён</b>\n\nПодключите автоплатёж, чтобы не потерять доступ.\n💰 Стоимость: ${amount} ₽`;

  return isAuto ? successMessage : notAutoPay;
};

const formatAmount = (amount: number): string => 
  amount.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB' });

export const message_renew_tomorrow = (amount: number): string => {
  return `⚠️ <b>Не забудьте продлить</b>\n\n📅 Срок истекает завтра. Оплатите, чтобы не потерять доступ.\n💰 Сумма: ${formatAmount(amount)}`;
};

export const message_subscription_deleted = (): string => {
  return `🚫 <b>Ваша подписка удалена</b>\n\n🔒 Доступ к сервису прекращён.\n🗑 Все активные ключи доступа удалены.\n\nЧтобы снова воспользоваться сервисом, оформите новую подписку.`;
};