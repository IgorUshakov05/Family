import { Types } from "mongoose";
export interface IServer {
    _id: Types.ObjectId;
    id: string;
    name: string;
    host: string;
    apiPort: number;
    secretEncrypted: string;
    protocol: "vless";
    security: "reality";
    publicKey: string;
    shortId: string;
    serverName: string;
    inbounds: {
        tag: string;
        port: number;
        network: string;
    }[];
    status: "online" | "offline";
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: import("mongoose").Model<IServer, {}, {}, {}, import("mongoose").Document<unknown, {}, IServer, {}, import("mongoose").DefaultSchemaOptions> & IServer & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any, IServer & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=ServersSchema.d.ts.map