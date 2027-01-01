import { Scenes, session, Telegraf } from "telegraf";
import conf from "../conf/conf.js";
import registrationWizard from "./scenes/registration.js";
import paymentWizard from "./scenes/payment.js";
import paymentSceneWizard from "./scenes/payment_menu.js";
import { markup_start } from "./markups/markaps.js";
import autoPaymentScene from "./scenes/auto_pay_mange.js";
import { autoPaymentActions } from "./action/auto_pay.js";
import iphoneUseSceneWizard from "./scenes/iphone.js";
import { instructionIPhone } from "./scenes/instructionIPhone.js";
import familySceneWizard from "./scenes/family.js";
const BOT_TOKEN = conf.BOT_TOKEN;
if (!BOT_TOKEN) {
    throw new Error("BOT_TOKEN is not defined in .env");
}
const bot = new Telegraf(BOT_TOKEN);
const stage = new Scenes.Stage([
    registrationWizard,
    paymentWizard,
    paymentSceneWizard,
    familySceneWizard,
    autoPaymentScene,
    iphoneUseSceneWizard,
]);
bot.use(session());
bot.use(stage.middleware());
bot.start(async (ctx) => {
    const payload = ctx.startPayload;
    const [action, userPart] = payload.split("_");
    const user_id = userPart?.startsWith("userId=")
        ? userPart.slice("userId=".length)
        : null;
    console.log([action, user_id]);
    await ctx.scene.enter("registration", {
        action,
        user_id,
    });
});
autoPaymentActions(bot);
bot.on("message", async (ctx) => {
    const text = ctx.message.text;
    if (!text)
        return;
    switch (text) {
        case "💳 Подписка":
            await ctx.scene.enter("payment_menu");
            break;
        case "🏠 Главное меню":
            ctx.reply("Выберете нужное действие", { ...markup_start });
            break;
        case "💳 Оформить подписку":
            await ctx.scene.enter("payment");
            break;
        // case "🤖 Автоплатеж":
        //   await ctx.scene.enter("auto_pay_manage");
        // break;
        case "🍏 Если у меня IPhone?":
            await instructionIPhone(ctx);
            break;
        case "🍏 У меня IPhone":
            await ctx.scene.enter("use_iphone");
            break;
        case "❤️ Семья":
            await ctx.scene.enter("family");
            break;
        default:
            break;
    }
});
bot.command("cancel", async (ctx) => {
    await ctx.scene.leave();
    await ctx.reply("Регистрация отменена.");
});
bot.help(async (ctx) => {
    await ctx.reply("Доступные команды:\n\n" +
        "/start — Запуск\n" +
        "/cancel — Отмена\n" +
        "/help — Помощь");
});
bot.catch((error, ctx) => {
    console.error(`Telegram error (${ctx.updateType}):`, error);
});
const startBot = async () => {
    await bot.launch();
    console.log("🤖 Telegram bot successfully started");
};
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
export { bot };
export default startBot;
//# sourceMappingURL=bot.js.map