import crypto from "crypto";
import conf from "../conf/conf.js";
const ALGORITHM = "aes-256-gcm";
const ENCRYPTION_KEY = conf.ENCRYPTION_KEY;
if (!ENCRYPTION_KEY || !/^[0-9a-fA-F]{64}$/.test(ENCRYPTION_KEY)) {
    throw new Error("Invalid ENCRYPTION_KEY");
}
const KEY = Buffer.from(ENCRYPTION_KEY, "hex");
export const encrypt = (text) => {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    const encrypted = Buffer.concat([
        cipher.update(text, "utf8"),
        cipher.final(),
    ]);
    const authTag = cipher.getAuthTag();
    return [
        iv.toString("hex"),
        authTag.toString("hex"),
        encrypted.toString("hex"),
    ].join(":");
};
export const decrypt = (encryptedText) => {
    const [ivHex, authTagHex, encryptedHex] = encryptedText.split(":");
    if (!ivHex || !authTagHex || encryptedHex === undefined) {
        throw new Error("Invalid encrypted data");
    }
    const iv = Buffer.from(ivHex, "hex");
    const authTag = Buffer.from(authTagHex, "hex");
    const encrypted = Buffer.from(encryptedHex, "hex");
    if (iv.length !== 12 || authTag.length !== 16) {
        throw new Error("Invalid encryption parameters");
    }
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([
        decipher.update(encrypted),
        decipher.final(),
    ]);
    return decrypted.toString("utf8");
};
//# sourceMappingURL=encryption.service.js.map