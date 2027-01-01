import { v4 as uuidv4 } from "uuid";
import User, { IUser } from "../Schema/UserSchema.js";
import bcrypt from "bcrypt";
import { passwordService } from "../../service/bcrypt.service.js";
import { message } from "telegraf/filters";
import conf from "../../conf/conf.js";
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

export const FindUserToLogin = async (
  chat_id: number,
): Promise<FindUserToLoginResponse | FindUserToLoginError> => {
  try {
    if (!Number.isSafeInteger(chat_id) || chat_id <= 0) {
      return {
        success: false,
        message: "Некорректный Telegram ID",
      };
    }

    const user = await User.findOne({ chat_id }).select(
      "id chat_id login name surname",
    );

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
  } catch (error) {
    console.error("FindUserToLogin error:", error);

    return {
      success: false,
      message: "Внутренняя ошибка сервера",
    };
  }
};

export const CreateUser = async ({
  login,
  password,
  avatar,
  surname,
  name,
  chat_id,
  user_id_telegram,
}: CreateUserDTO): Promise<
  | {
      success: true;
      message: string;
      user: IUser;
    }
  | { success: false; message: string }
> => {
  try {
    const existingUser = await User.findOne({
      $or: [{ chat_id }, { login }],
    });

    if (existingUser) {
      return {
        success: false,
        message:
          "Пользователь с таким Telegram ID или логином уже зарегистрирован.",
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
  } catch (error) {
    console.error("CreateUser error:", error);

    return {
      success: false,
      message: "Ошибка при создании пользователя",
    };
  }
};
type LoginUserResponse =
  | {
      success: false;
      message: string;
    }
  | {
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
export const LoginUser = async ({
  login,
  password,
}: LoginUserDTO): Promise<LoginUserResponse> => {
  try {
    const user = await User.findOne({ login });
    console.log(user);
    if (!user) {
      return {
        success: false,
        message: "Неверный логин или пароль",
      };
    }

    const isPasswordValid = await passwordService.validatePassword(
      password,
      user.password,
    );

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
  } catch (error) {
    console.error("LoginUser error:", error);

    return {
      success: false,
      message: "Внутренняя ошибка сервера",
    };
  }
};

export const GetPhotoUser = async (userID: string) => {
  try {
    let user = await User.findOne({ id: userID }).select("avatar").lean();
    if (!user) return null;
    return user.avatar;
  } catch (error) {
    return null;
  }
};

export const GetUserLoginOfChatID = async (chat_id: number) => {
  try {
    let user = await User.findOne({ chat_id }).select("login _id id").lean();
    if (!user) return null;
    return { login: user.login, _id: user._id, id: user.id };
  } catch (error) {
    return null;
  }
};
