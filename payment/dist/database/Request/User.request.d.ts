import { Types, HydratedDocument } from "mongoose";
import { type IAccess } from "../Schema/AccessSchema.js";
import { type IServer } from "../Schema/ServersSchema.js";
export type AccessWithServer = Omit<IAccess, "server"> & {
    server: HydratedDocument<IServer>;
};
export declare const getUserKeysAndServer: (user_ids: Types.ObjectId[]) => Promise<AccessWithServer[]>;
//# sourceMappingURL=User.request.d.ts.map