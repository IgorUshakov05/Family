// shared/utils/password.service.ts
import { hash, compare } from "bcrypt";

const SALT_ROUNDS = 12;

export class PasswordService {
  async hashPassword(plainPassword: string): Promise<string> {
    return hash(plainPassword, SALT_ROUNDS);
  }

  async validatePassword(
    plainPassword: string,
    storedHash: string,
  ): Promise<boolean> {
    if (!plainPassword || !storedHash) return false;
    try {
      return await compare(plainPassword, storedHash);
    } catch {
      return false;
    }
  }
}

export const passwordService = new PasswordService();


