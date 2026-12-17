import { Types } from "mongoose";
interface SetRefreshTokenOptions {
    user_id: Types.ObjectId;
    refreshToken: string;
    deviceName?: string;
}
export declare const SetRefreshToken: ({ user_id, refreshToken, deviceName, }: SetRefreshTokenOptions) => Promise<import("mongoose").Document<unknown, {}, import("../Schema/SessionSchema.js").IUserSession, {}, import("mongoose").DefaultSchemaOptions> & import("../Schema/SessionSchema.js").IUserSession & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare const FindUserByRefreshToken: (refreshToken: string, id: string) => Promise<{
    success: true;
    id: string;
    login: string;
} | {
    success: false;
    message: string;
}>;
export {};
//# sourceMappingURL=Token.request.d.ts.map