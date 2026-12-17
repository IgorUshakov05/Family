import { IAccess } from "../Schema/AccessSchema.js";
import { IServer } from "../Schema/ServersSchema.js";
export type CreateAccessData = Omit<IAccess, "_id" | "id" | "createdAt" | "updatedAt" | "status">;
export declare const create_access: (data: CreateAccessData) => Promise<IAccess>;
export declare const get_server_with_fewest_users: () => Promise<IServer | null>;
export interface UserAccessLink {
    uuid: string;
    host: string;
    port: number;
    serverName: string;
    publicKey: string;
    shortId: string;
    name: string;
}
export type UserAccessResult = {
    success: true;
    link: UserAccessLink;
} | {
    success: false;
    message: string;
};
export declare const user_access: (id: string) => Promise<UserAccessResult>;
//# sourceMappingURL=Access.request.d.ts.map