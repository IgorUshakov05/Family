import { Scenes, Telegraf } from "telegraf";
export type MyContext = Scenes.WizardContext;
declare const bot: Telegraf<MyContext>;
declare const startBot: () => Promise<void>;
export { bot };
export default startBot;
//# sourceMappingURL=bot.d.ts.map