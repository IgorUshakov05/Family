import { Types } from "mongoose";
import { getUserKeysAndServer } from "../database/Request/User.request.js";
import Server from "../servers/index.js";
import { decrypt } from "./encryption.service.js";

export const removeUserKeyFromServer = async (
  user_ids: Types.ObjectId[],
): Promise<void> => {
  try {
    const serversAndKeys = await getUserKeysAndServer(user_ids);
    console.log(serversAndKeys, " status");
    if (!serversAndKeys.length) return;

    for (const access of serversAndKeys) {
      const server = access.server;
      if (!server) continue;

      const secret = decrypt(server.secretEncrypted);

      const init_server = new Server(server.host, server.apiPort, secret);
      console.log(await init_server.getInfo())
      let deleted = await init_server.deleteUser(access.login);
      console.log(deleted);
      console.log(
        `[removeUserKeyFromServer] Удалён ключ ${access.uuid} с сервера ${server.host}`,
      );
    }
  } catch (error) {
    console.error("[removeUserKeyFromServer]", error);
    throw error;
  }
};
