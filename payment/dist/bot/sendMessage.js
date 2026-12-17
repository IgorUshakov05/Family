"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessage = sendMessage;
const axios_1 = __importStar(require("axios"));
const conf_1 = __importDefault(require("../conf/conf"));
const MAX_RETRIES = conf_1.default.MAX_RETRIES;
const RETRY_DELAY = conf_1.default.RETRY_DELAY;
const REQUEST_TIMEOUT = conf_1.default.REQUEST_TIMEOUT;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/** Ошибки, которые стоит повторить */
const isRetryableError = (error) => {
    if ((0, axios_1.isAxiosError)(error)) {
        // Сетевые ошибки: соединение оборвалось или не установилось
        if (!error.response)
            return true;
        const status = error.response.status;
        // 429 — лимит запросов, остальное — ошибки API, повторы не помогут
        return status === 429;
    }
    // Прочее (таймаут axios, транспортные ошибки Node)
    const code = error?.code;
    return code === "ECONNRESET" || code === "ETIMEDOUT" || code === "ECONNREFUSED";
};
async function sendMessage(text, chat_id) {
    const url = `https://api.telegram.org/bot${conf_1.default.BOT_TOKEN}/sendMessage`;
    const payload = {
        chat_id,
        text,
        parse_mode: "HTML",
    };
    let lastError;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            const response = await axios_1.default.post(url, payload, {
                timeout: REQUEST_TIMEOUT,
                headers: { "Content-Type": "application/json" },
            });
            const data = response.data;
            if (!data.ok) {
                // Telegram сам просит подождать при 429 — слушаем его
                if (data.parameters?.retry_after) {
                    await sleep(data.parameters.retry_after * 1000);
                    attempt--; // попытка «не считается»
                    continue;
                }
                throw new Error(`Telegram API error: ${data.description}`);
            }
            return data.result;
        }
        catch (error) {
            lastError = error;
            // Ошибки API (кроме 429) ретраить бессмысленно — пробрасываем сразу
            const isApiError = (0, axios_1.isAxiosError)(error) &&
                error.response !== undefined &&
                error.response.status !== 429;
            if (isApiError) {
                const status = error.response?.status;
                const description = error.response
                    ?.data?.description;
                throw new Error(`Telegram API error (${status}): ${description}`);
            }
            if (!isRetryableError(error)) {
                throw error;
            }
            if (attempt < MAX_RETRIES) {
                const delay = RETRY_DELAY * attempt;
                const code = (0, axios_1.isAxiosError)(error)
                    ? (error.code ?? error.message)
                    : String(error);
                console.warn(`[sendMessage] Попытка ${attempt}/${MAX_RETRIES} не удалась (chat_id=${chat_id}), повтор через ${delay} мс:`, code);
                await sleep(delay);
            }
        }
    }
    throw lastError;
}
//# sourceMappingURL=sendMessage.js.map