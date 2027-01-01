import { Markup } from "telegraf";
export const markup_start = Markup.keyboard([
    ["💳 Подписка"],
    ["🍏 Если у меня IPhone?"],
])
    .resize()
    .persistent();
export const markup_payment_menu_not_pay = Markup.keyboard([
    ["💳 Оформить подписку"],
    ["🏠 Главное меню"],
])
    .resize()
    .persistent();
export const markup_payment_menu_with_pay = Markup.keyboard([
    ["💳 Оформить подписку"],
    ["🍏 У меня IPhone"],
    ["❤️ Семья"],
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
export const markup_family = (isMember) => {
    return Markup.keyboard(isMember
        ? [
            ["🔗 Пригласить участника"],
            ["🚪 Покинуть семью"],
            ["🔄 Обновить"],
            ["🏠 Главное меню"],
        ]
        : [
            ["🔗 Создать приглашение"],
            ["🔄 Обновить"],
            ["🏠 Главное меню"],
        ])
        .resize()
        .persistent();
};
export const markup_family_leave = Markup.inlineKeyboard([
    [
        Markup.button.callback("✅ Да, покинуть семью", "family_leave_confirm"),
    ],
    [
        Markup.button.callback("❌ Отмена", "family_leave_cancel"),
    ],
]);
//# sourceMappingURL=markaps.js.map