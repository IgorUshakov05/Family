import { AddUserResponse, DeleteUserResponse, ServerInfo } from "../types/Server.js";
declare class Server {
    host: string;
    port: number;
    SECRET_KEYS: string;
    constructor(host: string, port: number, SECRET_KEYS: string);
    private get api();
    getInfo(): Promise<ServerInfo>;
    checkHealf(): Promise<"online" | "offline">;
    createUser(email: string): Promise<AddUserResponse>;
    deleteUser(email: string): Promise<DeleteUserResponse>;
}
export default Server;
//# sourceMappingURL=index.d.ts.map