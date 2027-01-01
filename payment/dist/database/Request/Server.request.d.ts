import { IServer } from "../Schema/ServersSchema.js";
type CreateServerData = Omit<IServer, "_id" | "id" | "createdAt" | "updatedAt" | "status"> & {
    status?: IServer["status"];
};
export declare const create_server: (data: CreateServerData) => Promise<IServer>;
export {};
//# sourceMappingURL=Server.request.d.ts.map