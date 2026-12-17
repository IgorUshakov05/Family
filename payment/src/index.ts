import cron from "node-cron";

import { connectDB } from "./database";
import { messageAboutPayToday } from "./service/autoPay";
import { messageAboutPayTomorrow } from "./service/spamMessageYestaday";

const runDailyTasks = async () => {
  console.log("========== DAILY TASKS START ==========");

  try {
    // Оплата сегодня
    await messageAboutPayToday();

    // Напоминание об оплате завтра
    await messageAboutPayTomorrow();

    console.log("========== DAILY TASKS COMPLETED ==========");
  } catch (error) {
    console.error("[Scheduler] Ошибка выполнения задач:", error);
  }
};

const main = async () => {
  await connectDB();

  console.log("[Scheduler] Connected to DataBase");

  // Каждый день в 10:00
  cron.schedule(
    "0 10 * * *",
    async () => {
      await runDailyTasks();
    },
    {
      timezone: "Asia/Krasnoyarsk",
    },
  );

  console.log("[Scheduler] Запланирован ежедневный запуск в 10:00");
};

main().catch((err) => {
  console.error("[Scheduler] Fatal error:", err);
  process.exit(1);
});