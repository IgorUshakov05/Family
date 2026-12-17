import startBot from "./bot/bot.js";
import { startServer } from "./server.js";
const startAllService = async () => {
    try {
        await startServer();
        await startBot();
        console.log("🚀 Family Connect успешно запущен");
    }
    catch (error) {
        console.error("Ошибка запуска приложения:", error);
        process.exit(1);
    }
};
startAllService();
//# sourceMappingURL=start.js.map