import { bot } from "../bot/bot.js";

export const GetAvatarUrl = async (
  fileId: string | null,
): Promise<string | null> => {
  if (!fileId) return null;

  try {
    const url = await bot.telegram.getFileLink(fileId);
    return url.href;
  } catch (error) {
    console.error("GetAvatarUrl error:", error);
    return null;
  }
};
