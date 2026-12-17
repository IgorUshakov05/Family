import axios, { AxiosError, isAxiosError } from "axios";
import conf from "../conf/conf";

const MAX_RETRIES = conf.MAX_RETRIES;
const RETRY_DELAY = conf.RETRY_DELAY;
const REQUEST_TIMEOUT = conf.REQUEST_TIMEOUT;

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/** Ответ Telegram Bot API */
interface TgResponse<T = Record<string, unknown>> {
  ok: boolean;
  result?: T;
  description?: string;
  /** Приходит только при 429 Too Many Requests */
  parameters?: {
    retry_after?: number;
  };
}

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

interface SendMessagePayload {
  chat_id: number;
  text: string;
  parse_mode: "HTML";
}

/** Ошибки, которые стоит повторить */
const isRetryableError = (error: unknown): boolean => {
  if (isAxiosError(error)) {
    // Сетевые ошибки: соединение оборвалось или не установилось
    if (!error.response) return true;

    const status = error.response.status;
    // 429 — лимит запросов, остальное — ошибки API, повторы не помогут
    return status === 429;
  }
  // Прочее (таймаут axios, транспортные ошибки Node)
  const code = (error as NodeJS.ErrnoException)?.code;
  return code === "ECONNRESET" || code === "ETIMEDOUT" || code === "ECONNREFUSED";
};

export async function sendMessage(
  text: string,
  chat_id: number,
): Promise<TgSentMessage> {
  const url = `https://api.telegram.org/bot${conf.BOT_TOKEN}/sendMessage`;
  const payload: SendMessagePayload = {
    chat_id,
    text,
    parse_mode: "HTML",
  };

  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await axios.post<TgResponse>(url, payload, {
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

      return data.result as any;
    } catch (error: unknown) {
      lastError = error;

      // Ошибки API (кроме 429) ретраить бессмысленно — пробрасываем сразу
      const isApiError =
        isAxiosError(error) &&
        error.response !== undefined &&
        error.response.status !== 429;

      if (isApiError) {
        const status = (error as AxiosError).response?.status;
        const description = ((error as AxiosError).response
          ?.data as TgResponse | undefined)?.description;
        throw new Error(`Telegram API error (${status}): ${description}`);
      }

      if (!isRetryableError(error)) {
        throw error;
      }

      if (attempt < MAX_RETRIES) {
        const delay = RETRY_DELAY * attempt;
        const code = isAxiosError(error)
          ? (error.code ?? error.message)
          : String(error);
        console.warn(
          `[sendMessage] Попытка ${attempt}/${MAX_RETRIES} не удалась (chat_id=${chat_id}), повтор через ${delay} мс:`,
          code,
        );
        await sleep(delay);
      }
    }
  }

  throw lastError;
}
