import jwt from "jsonwebtoken";
import type { Algorithm, SignOptions } from "jsonwebtoken";
import crypto from "node:crypto";
import conf from "../conf/conf.js";

export interface AccessPayload {
  user_id: string;
  user_login: string;
  iat?: number;
  success: true;
  exp?: number;
}

const ALG: Algorithm = "HS256";

// 30 дней в миллисекундах
export const REFRESH_TTL = 30 * 24 * 60 * 60 * 1000;

export class TokenService {
  // ACCESS TOKEN
  signAccess(user_id: string, user_login: string): string {
    return jwt.sign({ user_id, user_login }, conf.SECRET_KEY, {
      algorithm: ALG,
      expiresIn: conf.ACCESS_TTL as SignOptions["expiresIn"],
    });
  }
  verifyAccess(
    token: string,
  ): AccessPayload | { success: false; message: string } {
    try {
      const decoded = jwt.verify(token, conf.SECRET_KEY);
      if (
        typeof decoded === "string" ||
        typeof decoded.user_id !== "string" ||
        typeof decoded.user_login !== "string"
      ) {
        throw new Error("Invalid token payload");
      }
      return {
        user_id: decoded.user_id,
        user_login: decoded.user_login,
        iat: decoded.iat,
        success: true,
        exp: decoded.exp,
      };
    } catch (error) {
      console.log(error);
      return { success: false, message: "Токен истек" };
    }
  }
  decodeAccess(
    token: string,
  ): AccessPayload | { success: false; message: string } {
    try {
      const decoded = jwt.decode(token);
      console.log(decoded);
      if (
        !decoded ||
        typeof decoded === "string" ||
        typeof decoded.user_id !== "string" ||
        typeof decoded.user_login !== "string"
      ) {
        throw new Error("Invalid token payload");
      }

      return {
        user_id: decoded.user_id,
        user_login: decoded.user_login,
        iat: decoded.iat,
        success: true,
        exp: decoded.exp,
      };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        message: "Некорректный токен",
      };
    }
  }
  generateRefresh(): string {
    return crypto.randomBytes(64).toString("base64url");
  }

  hashRefresh(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
  }

  getRefreshExpiresAt(): Date {
    return new Date(Date.now() + REFRESH_TTL);
  }
}

export const tokenService = new TokenService();
