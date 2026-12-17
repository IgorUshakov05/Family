import dotenv from "dotenv";
import { SignOptions } from "jsonwebtoken";
type ExpiresIn = NonNullable<SignOptions["expiresIn"]>;
dotenv.config();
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

const conf: Config = {
  PORT: Number(process.env.PORT),
  ADMIN_MAIL: String(process.env.ADMIN_MAIL),
  MODE: process.env.MODE as "DEV" | "PROD",
  SHOP_ID: String(process.env.SHOP_ID),
  ACCESS_TTL: String(process.env.ACCESS_TTL) as ExpiresIn,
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
  MAX_RETRIES: Number(process.env.MAX_RETRIES ?? 3),
  RETRY_DELAY: Number(process.env.RETRY_DELAY ?? 1000),
  REQUEST_TIMEOUT: Number(process.env.REQUEST_TIMEOUT ?? 10000),
};

export default conf;
