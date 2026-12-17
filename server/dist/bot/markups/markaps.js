import { Markup } from "telegraf";
export const markup_start = Markup.keyboard([["💳 Подписка"]])
    .resize()
    .persistent();
export const markup_payment_menu_not_pay = Markup.keyboard([
    ["💳 Оформить подписку"],
    ["🏠 Главное меню"],
])
    .resize()
    .persistent();
export const markup_payment_menu_with_pay = Markup.keyboard([
    ["🤖 Автоплатеж", "💳 Оформить подписку"],
    ["🏠 Главное меню"],
])
    .resize()
    .persistent();
export const markup_manage_auto_pay = (saved) => {
    return Markup.inlineKeyboard([
        [
            saved
                ? Markup.button.callback("🔴 Отключить", "disable")
                : Markup.button.callback("🟢 Включить", "enable"),
        ],
    ]);
};
//# sourceMappingURL=markaps.js.map