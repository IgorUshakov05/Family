/** Сообщение, которое возвращает sendMessage */
interface TgSentMessage {
    message_id: number;
    from?: {
        id: number;
        is_bot: boolean;
        username?: string;
    };
    chat: {
        id: number;
        type: string;
    };
    date: number;
    text?: string;
}
export declare function sendMessage(text: string, chat_id: number): Promise<TgSentMessage>;
export {};
//# sourceMappingURL=sendMessage.d.ts.map