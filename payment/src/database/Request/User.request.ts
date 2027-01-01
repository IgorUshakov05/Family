import { Types, HydratedDocument } from "mongoose";
import AccessSchema, { type IAccess } from "../Schema/AccessSchema.js";
import ServerModel, { type IServer } from "../Schema/ServersSchema.js";
import ServersSchema from "../Schema/ServersSchema.js";

export type AccessWithServer = Omit<IAccess, "server"> & {
  server: HydratedDocument<IServer>;
};

export const getUserKeysAndServer = async (
  user_ids: Types.ObjectId[],
): Promise<AccessWithServer[]> => {
  try {
    const accessKeysAndServer = await AccessSchema.find({
      user: { $in: user_ids },
    }).populate<{ server: HydratedDocument<IServer> }>({path:"server", model: ServerModel});
    console.log(accessKeysAndServer);
    return accessKeysAndServer;
  } catch (error) {
    console.error("[getUserKeysAndServer] Ошибка получения ключей:", error);
    throw error;
  }
};
