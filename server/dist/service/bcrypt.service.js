// shared/utils/password.service.ts
import { hash, compare } from "bcrypt";
const SALT_ROUNDS = 12;
export class PasswordService {
    async hashPassword(plainPassword) {
        return hash(plainPassword, SALT_ROUNDS);
    }
    async validatePassword(plainPassword, storedHash) {
        if (!plainPassword || !storedHash)
            return false;
        try {
            return await compare(plainPassword, storedHash);
        }
        catch {
            return false;
        }
    }
}
export const passwordService = new PasswordService();
//# sourceMappingURL=bcrypt.service.js.map