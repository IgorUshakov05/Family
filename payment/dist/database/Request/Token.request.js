"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FindUserByRefreshToken = exports.SetRefreshToken = void 0;
const mongoose_1 = require("mongoose");
const SessionSchema_js_1 = require("../Schema/SessionSchema.js");
const jwt_service_js_1 = require("../../service/jwt.service.js");
const UserSchema_js_1 = __importDefault(require("../Schema/UserSchema.js"));
const SetRefreshToken = async ({ user_id, refreshToken, deviceName, }) => {
    if (!mongoose_1.Types.ObjectId.isValid(user_id)) {
        throw new Error("Invalid user ID");
    }
    await SessionSchema_js_1.UserSession.deleteMany({
        userId: user_id,
    });
    const refreshTokenHash = jwt_service_js_1.tokenService.hashRefresh(refreshToken);
    const session = await SessionSchema_js_1.UserSession.create({
        userId: user_id,
        refreshTokenHash,
        deviceName: deviceName ?? "Unknown device",
        expiresAt: jwt_service_js_1.tokenService.getRefreshExpiresAt(),
        lastUsedAt: new Date(),
    });
    return session;
};
exports.SetRefreshToken = SetRefreshToken;
const FindUserByRefreshToken = async (refreshToken, id) => {
    if (!refreshToken) {
        throw new Error("Refresh token is required");
    }
    const session = await SessionSchema_js_1.UserSession.findOne({ refreshTokenHash: refreshToken });
    if (!session) {
        throw new Error("Session not found or expired");
    }
    console.log(session.id, id);
    const user = await UserSchema_js_1.default.findById(session.userId);
    if (!user) {
        throw Error("Токен умер");
    }
    if (user.id !== id) {
        return {
            success: false,
            message: "Refresh токен клиента и id из базы не совпадает",
        };
    }
    session.lastUsedAt = new Date();
    await session.save();
    return { success: true, id: user.id, login: user.login };
};
exports.FindUserByRefreshToken = FindUserByRefreshToken;
//# sourceMappingURL=Token.request.js.map