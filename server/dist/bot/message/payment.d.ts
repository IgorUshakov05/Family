import { Markup } from "telegraf";
export declare const income_payment: (amount: number, next_payment_date: string, isAutoPay: boolean) => string;
export declare const send_message: (chat_id: number, message: string, keyboard?: ReturnType<typeof Markup.inlineKeyboard>) => Promise<import("@telegraf/types").Message.TextMessage | null>;
//# sourceMappingURL=payment.d.ts.map