import { Types } from "mongoose";
export interface IAccess {
    id: string;
    _id: Types.ObjectId;
    user: Types.ObjectId;
    server: Types.ObjectId;
    login: string;
    uuid: string;
    inboundTag: string;
    status: "active" | "disabled";
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: import("mongoose").Model<IAccess, {}, {}, {}, import("mongoose").Document<unknown, {}, IAccess, {}, import("mongoose").DefaultSchemaOptions> & IAccess & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any, IAccess & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=AccessSchema.d.ts.map