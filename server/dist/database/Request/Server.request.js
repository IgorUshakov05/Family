import Server from "../Schema/ServersSchema.js";
export const create_server = async (data) => {
    const existingServer = await Server.findOne({
        host: data.host,
        apiPort: data.apiPort,
    });
    if (existingServer) {
        return existingServer;
    }
    return Server.create(data);
};
//# sourceMappingURL=Server.request.js.map