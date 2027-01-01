import { IUser } from "../Schema/UserSchema.js";
import { Types } from "mongoose";
interface CreateUserDTO {
    chat_id: number;
    surname: string;
    avatar?: string | null;
    name: string;
    login: string;
    password: string;
    user_id_telegram?: string;
}
interface FindUserToLoginResponse {
    success: true;
    message: string;
    data: {
        id: string;
        chat_id: number;
        user_id_telegram: string;
        login: string;
        name: string;
        surname: string;
    };
}
interface FindUserToLoginError {
    success: false;
    message: string;
}
export declare const FindUserToLogin: (chat_id: number) => Promise<FindUserToLoginResponse | FindUserToLoginError>;
export declare const CreateUser: ({ login, password, avatar, surname, name, chat_id, user_id_telegram, }: CreateUserDTO) => Promise<{
    success: true;
    message: string;
    user: IUser;
} | {
    success: false;
    message: string;
}>;
type LoginUserResponse = {
    success: false;
    message: string;
} | {
    success: true;
    message: string;
    data: {
        _id: Types.ObjectId;
        id: string;
        login: string;
        name: string | undefined;
        surname: string | undefined;
    };
};
interface LoginUserDTO {
    login: string;
    password: string;
}
export declare const LoginUser: ({ login, password, }: LoginUserDTO) => Promise<LoginUserResponse>;
export declare const GetPhotoUser: (userID: string) => Promise<string | null | undefined>;
export declare const GetUserLoginOfChatID: (chat_id: number) => Promise<{
    login: string;
    _id: Types.ObjectId;
    id: string;
} | null>;
export {};
//# sourceMappingURL=User.request.d.ts.map