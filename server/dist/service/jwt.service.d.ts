export interface AccessPayload {
    user_id: string;
    user_login: string;
    iat?: number;
    success: true;
    exp?: number;
}
export declare const REFRESH_TTL: number;
export declare class TokenService {
    signAccess(user_id: string, user_login: string): string;
    verifyAccess(token: string): AccessPayload | {
        success: false;
        message: string;
    };
    decodeAccess(token: string): AccessPayload | {
        success: false;
        message: string;
    };
    generateRefresh(): string;
    hashRefresh(token: string): string;
    getRefreshExpiresAt(): Date;
}
export declare const tokenService: TokenService;
//# sourceMappingURL=jwt.service.d.ts.map