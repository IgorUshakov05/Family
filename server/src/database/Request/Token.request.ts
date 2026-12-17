import { Types } from "mongoose";
import { UserSession } from "../Schema/SessionSchema.js";
import { tokenService } from "../../service/jwt.service.js";
import User, { IUser } from "../Schema/UserSchema.js";

interface SetRefreshTokenOptions {
  user_id: Types.ObjectId;
  refreshToken: string;
  deviceName?: string;
}

export const SetRefreshToken = async ({
  user_id,
  refreshToken,
  deviceName,
}: SetRefreshTokenOptions) => {
  if (!Types.ObjectId.isValid(user_id)) {
    throw new Error("Invalid user ID");
  }

  await UserSession.deleteMany({
    userId: user_id,
  });

  const refreshTokenHash = tokenService.hashRefresh(refreshToken);

  const session = await UserSession.create({
    userId: user_id,
    refreshTokenHash,
    deviceName: deviceName ?? "Unknown device",
    expiresAt: tokenService.getRefreshExpiresAt(),
    lastUsedAt: new Date(),
  });

  return session;
};

export const FindUserByRefreshToken = async (
  refreshToken: string,
  id: string,
): Promise<
  | { success: true; id: string; login: string }
  | { success: false; message: string }
> => {
  if (!refreshToken) {
    throw new Error("Refresh token is required");
  }
  const session = await UserSession.findOne({ refreshTokenHash: refreshToken });

  if (!session) {
    throw new Error("Session not found or expired");
  }
  console.log(session.id, id);
  const user = await User.findById(session.userId);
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
