import Server, { IServer } from "../Schema/ServersSchema.js";

type CreateServerData = Omit<
  IServer,
  "_id" | "id" | "createdAt" | "updatedAt" | "status"
> & {
  status?: IServer["status"];
};

export const create_server = async (
  data: CreateServerData,
): Promise<IServer> => {
  const existingServer = await Server.findOne({
    host: data.host,
    apiPort: data.apiPort,
  });

  if (existingServer) {
    return existingServer;
  }

  return Server.create(data);
};

