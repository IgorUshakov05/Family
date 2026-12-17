export declare class PasswordService {
    hashPassword(plainPassword: string): Promise<string>;
    validatePassword(plainPassword: string, storedHash: string): Promise<boolean>;
}
export declare const passwordService: PasswordService;
//# sourceMappingURL=bcrypt.service.d.ts.map