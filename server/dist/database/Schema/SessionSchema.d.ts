import mongoose from "mongoose";
import { Types } from "mongoose";
export interface IUserSession {
    userId: Types.ObjectId;
    refreshTokenHash: string;
    deviceName?: string;
    expiresAt: Date;
    createdAt: Date;
    lastUsedAt?: Date;
    revokedAt?: Date | null;
}
export declare const UserSession: mongoose.Model<IUserSession, {}, {}, {}, mongoose.Document<unknown, {}, IUserSession, {}, mongoose.DefaultSchemaOptions> & IUserSession & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IUserSession & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=SessionSchema.d.ts.map