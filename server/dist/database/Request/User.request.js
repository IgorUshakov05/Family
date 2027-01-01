import User from "../Schema/UserSchema.js";
import { passwordService } from "../../service/bcrypt.service.js";
import conf from "../../conf/conf.js";
export const FindUserToLogin = async (chat_id) => {
    try {
        if (!Number.isSafeInteger(chat_id) || chat_id <= 0) {
            return {
                success: false,
                message: "Некорректный Telegram ID",
            };
        }
        const user = await User.findOne({ chat_id }).select("id chat_id login name surname");
        if (!user) {
            return {
                success: false,
                message: "Пользователь не найден",
            };
        }
        return {
            success: true,
            message: `👋 Рад снова видеть тебя, ${user.name || "друг"}!

🏡 Добро пожаловать в ${conf.BOT_TITLE}!

Твой аккаунт успешно найден. Всё готово к работе! 🚀`,
            data: {
                id: user.id,
                chat_id: user.chat_id,
                login: user.login,
                name: user.name || "",
                user_id_telegram: user.user_id_telegram || "",
                surname: user.surname || "",
            },
        };
    }
    catch (error) {
        console.error("FindUserToLogin error:", error);
        return {
            success: false,
            message: "Внутренняя ошибка сервера",
        };
    }
};
export const CreateUser = async ({ login, password, avatar, surname, name, chat_id, user_id_telegram, }) => {
    try {
        const existingUser = await User.findOne({
            $or: [{ chat_id }, { login }],
        });
        if (existingUser) {
            return {
                success: false,
                message: "Пользователь с таким Telegram ID или логином уже зарегистрирован.",
            };
        }
        const hashedPassword = await passwordService.hashPassword(password);
        const user = await User.create({
            login,
            password: hashedPassword,
            surname,
            name,
            chat_id,
            avatar: avatar ?? undefined,
            user_id_telegram,
        });
        console.log(login, password);
        return {
            success: true,
            message: "Пользователь успешно создан",
            user,
        };
    }
    catch (error) {
        console.error("CreateUser error:", error);
        return {
            success: false,
            message: "Ошибка при создании пользователя",
        };
    }
};
export const LoginUser = async ({ login, password, }) => {
    try {
        const user = await User.findOne({ login });
        console.log(user);
        if (!user) {
            return {
                success: false,
                message: "Неверный логин или пароль",
            };
        }
        const isPasswordValid = await passwordService.validatePassword(password, user.password);
        if (!isPasswordValid) {
            return {
                success: false,
                message: "Неверный логин или пароль",
            };
        }
        return {
            success: true,
            message: "Успех!",
            data: {
                _id: user._id,
                id: user.id,
                name: user.name,
                surname: user.surname,
                login: user.login,
            },
        };
    }
    catch (error) {
        console.error("LoginUser error:", error);
        return {
            success: false,
            message: "Внутренняя ошибка сервера",
        };
    }
};
export const GetPhotoUser = async (userID) => {
    try {
        let user = await User.findOne({ id: userID }).select("avatar").lean();
        if (!user)
            return null;
        return user.avatar;
    }
    catch (error) {
        return null;
    }
};
export const GetUserLoginOfChatID = async (chat_id) => {
    try {
        let user = await User.findOne({ chat_id }).select("login _id id").lean();
        if (!user)
            return null;
        return { login: user.login, _id: user._id, id: user.id };
    }
    catch (error) {
        return null;
    }
};
//# sourceMappingURL=User.request.js.map