import conf from "../conf/conf.js";
import { get_server_with_fewest_users } from "../database/Request/Access.request.js";
import { create_server } from "../database/Request/Server.request.js";
import { encrypt } from "../service/encryption.service.js";
import Server from "./index.js";

export async function initialFirstServer() {
  const first_server = new Server(
    conf.FIRST_SERVER_HOST,
    conf.FIRST_SERVER_PORT,
    conf.FIRST_SERVER_SECRET,
  );
  const info = await first_server.getInfo();
  const isOnline = await first_server.checkHealf();
  console.log(info);
  let secret_key = encrypt(conf.FIRST_SERVER_SECRET);
  await create_server({
    apiPort: first_server.port,
    host: first_server.host,
    secretEncrypted: secret_key,
    name: info.serverName,
    shortId: info.shortId,
    protocol: info.protocol,
    inbounds: info.inbounds,
    publicKey: info.publicKey,
    security: info.security,
    serverName: info.serverName,
    status: isOnline,
  });
}
