import dotenv from "dotenv";
dotenv.config();
const conf = {
    PORT: Number(process.env.PORT),
    ADMIN_MAIL: String(process.env.ADMIN_MAIL),
    MODE: process.env.MODE,
    SHOP_ID: String(process.env.SHOP_ID),
    ACCESS_TTL: String(process.env.ACCESS_TTL),
    PRICE_PER_REQUEST: Number(process.env.PRICE_PER_REQUEST),
    BOT_TAG: String(process.env.BOT_TAG),
    SECRET_KEY: String(process.env.SECRET_KEY),
    ENCRYPTION_KEY: String(process.env.ENCRYPTION_KEY),
    BOT_TITLE: String(process.env.BOT_TITLE),
    STORE_FOLDER: String(process.env.STORE_FOLDER),
    YOOUKASSA_SECKRET_KEY: String(process.env.YOOUKASSA_SECKRET_KEY),
    DATABASE_URI_DEV: String(process.env.DATABASE_URI_DEV),
    DATABASE_URI_PROD: String(process.env.DATABASE_URI_PROD),
    BOT_TOKEN: String(process.env.BOT_TOKEN),
    BASE_URL: String(process.env.BASE_URL),
    FIRST_SERVER_SECRET: String(process.env.FIRST_SERVER_SECRET),
    FIRST_SERVER_HOST: String(process.env.FIRST_SERVER_HOST),
    FIRST_SERVER_PORT: Number(process.env.FIRST_SERVER_PORT),
};
export default conf;
//# sourceMappingURL=conf.js.map