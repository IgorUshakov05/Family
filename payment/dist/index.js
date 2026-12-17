"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cron_1 = __importDefault(require("node-cron"));
const database_1 = require("./database");
const autoPay_1 = require("./service/autoPay");
const spamMessageYestaday_1 = require("./service/spamMessageYestaday");
const runDailyTasks = async () => {
    console.log("========== DAILY TASKS START ==========");
    try {
        // Оплата сегодня
        await (0, autoPay_1.messageAboutPayToday)();
        // Напоминание об оплате завтра
        await (0, spamMessageYestaday_1.messageAboutPayTomorrow)();
        console.log("========== DAILY TASKS COMPLETED ==========");
    }
    catch (error) {
        console.error("[Scheduler] Ошибка выполнения задач:", error);
    }
};
const main = async () => {
    await (0, database_1.connectDB)();
    console.log("[Scheduler] Connected to DataBase");
    // Каждый день в 10:00
    node_cron_1.default.schedule("0 10 * * *", async () => {
        await runDailyTasks();
    }, {
        timezone: "Asia/Krasnoyarsk",
    });
    console.log("[Scheduler] Запланирован ежедневный запуск в 10:00");
};
main().catch((err) => {
    console.error("[Scheduler] Fatal error:", err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map