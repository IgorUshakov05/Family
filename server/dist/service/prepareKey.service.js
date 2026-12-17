import { user_access } from "../database/Request/Access.request.js";
export async function PrepareAcessKey(user_id) {
    let result = await user_access(user_id);
    console.log(result);
    if (!result.success)
        return { success: false, message: result.message };
    const { uuid, host, port, serverName, publicKey, shortId, name } = result.link;
    const encodedName = encodeURIComponent(name ?? "VPN");
    return {
        success: true,
        key: `vless://${uuid}@${host}:${port}?type=tcp&security=reality&pbk=${publicKey}&fp=chrome&sni=${serverName}&sid=${shortId}&flow=xtls-rprx-vision#${encodedName}`,
    };
}
//# sourceMappingURL=prepareKey.service.js.map