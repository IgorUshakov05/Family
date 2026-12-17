import { SignOptions } from "jsonwebtoken";
type ExpiresIn = NonNullable<SignOptions["expiresIn"]>;
interface Config {
    PORT: number;
    MODE: "DEV" | "PROD";
    DATABASE_URI_DEV: string;
    DATABASE_URI_PROD: string;
    BOT_TOKEN: string;
    SHOP_ID: string;
    BASE_URL: string;
    BOT_TAG: string;
    ADMIN_MAIL: string;
    BOT_TITLE: string;
    YOOUKASSA_SECKRET_KEY: string;
    ACCESS_TTL: ExpiresIn;
    PRICE_PER_REQUEST: number;
    SECRET_KEY: string;
    ENCRYPTION_KEY: string;
    STORE_FOLDER: string;
    FIRST_SERVER_SECRET: string;
    FIRST_SERVER_HOST: string;
    FIRST_SERVER_PORT: number;
    MAX_RETRIES: number;
    RETRY_DELAY: number;
    REQUEST_TIMEOUT: number;
}
declare const conf: Config;
export default conf;
//# sourceMappingURL=conf.d.ts.map