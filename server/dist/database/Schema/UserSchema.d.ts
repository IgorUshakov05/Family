import { Document } from "mongoose";
export interface IUser extends Document {
    id: string;
    login: string;
    password: string;
    surname: string | undefined;
    avatar: string | undefined;
    name: string | undefined;
    chat_id: number;
    user_id_telegram: string | undefined;
}
declare const User: import("mongoose").Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any, IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export default User;
//# sourceMappingURL=UserSchema.d.ts.map