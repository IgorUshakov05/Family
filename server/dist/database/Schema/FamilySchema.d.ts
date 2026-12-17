import mongoose, { Types } from "mongoose";
export interface IFamily {
    _id: string;
    users_id: Types.ObjectId[];
    createdAt: Date;
    lastUsedAt?: Date;
    revokedAt?: Date | null;
}
export declare const Family: mongoose.Model<IFamily, {}, {}, {}, mongoose.Document<unknown, {}, IFamily, {}, mongoose.DefaultSchemaOptions> & IFamily & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, IFamily & Required<{
    _id: string;
}> & {
    __v: number;
}>;
//# sourceMappingURL=FamilySchema.d.ts.map