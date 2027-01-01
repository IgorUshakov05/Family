import { markup_payment_menu_not_pay } from "../markups/markaps.js";

export const instructionIPhone = (ctx:any) => {
  const message = [
    "🍏 <b>Пользуетесь iPhone? Установите приложение ДО оформления подписки!</b>\n\n",
    "Чтобы после оплаты сразу подключить Family VPN, заранее подготовьте свой iPhone:\n\n",
    '1. Перейдите в <a href="https://apps.apple.com/ru/app/v2rage/id6761075402">App Store → V2Rage</a>.\n',
    "2. Нажмите «Загрузить» и дождитесь установки.\n",
    "3. Откройте V2Rage и убедитесь, что приложение запускается.\n\n",
    "⚠️ <b>Важно:</b> установите V2Rage именно сейчас, до оформления подписки. Это займёт всего пару минут и позволит не отвлекаться на установку после оплаты.\n\n",
    "Сам ключ и инструкцию по подключению вы получите после оформления подписки. Пока ничего настраивать не нужно.",
  ].join("");
  ctx.reply(message, {
    parse_mode: "HTML",
    ...markup_payment_menu_not_pay,
  });
};
