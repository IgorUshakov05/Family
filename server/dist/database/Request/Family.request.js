import User from "../Schema/UserSchema.js";
import { Family } from "../Schema/FamilySchema.js";
export const FindUSerFamily = async (user_id) => {
    try {
        const user = await User.findOne({ id: user_id }).select("_id");
        if (!user) {
            return {
                success: false,
                message: "Пользователь не найден",
            };
        }
        const family = await Family.findOne({
            users_id: user._id,
            revokedAt: null,
        }).populate({
            path: "users_id",
            select: "name surname id user_id_telegram",
        });
        return {
            success: true,
            family,
        };
    }
    catch (error) {
        console.error("FindUSerFamily error:", error);
        return {
            success: false,
            message: "Ошибка при поиске семьи",
        };
    }
};
export const ComeToFamily = async (inviterID, newMemberID) => {
    try {
        if (inviterID === newMemberID) {
            return {
                success: false,
                message: "Нельзя вступить в семью по собственной ссылке.",
            };
        }
        const users = await User.find({
            id: { $in: [inviterID, newMemberID] },
        })
            .select("_id id name surname user_id_telegram")
            .lean();
        const inviter = users.find((user) => user.id === inviterID);
        console.log(inviter);
        const newMember = users.find((user) => user.id === newMemberID);
        if (!inviter) {
            return {
                success: false,
                message: "Пользователь, отправивший приглашение, не найден.",
            };
        }
        if (!newMember) {
            return {
                success: false,
                message: "Ваш аккаунт не найден. Попробуйте авторизоваться заново.",
            };
        }
        const [existingFamily, inviterFamily] = await Promise.all([
            Family.findOne({ users_id: newMember._id }).select("_id"),
            Family.findOne({ users_id: inviter._id }),
        ]);
        if (existingFamily) {
            return {
                success: false,
                message: "Вы уже состоите в семье. Чтобы вступить в другую, сначала покиньте текущую.",
            };
        }
        if (!inviterFamily) {
            const newFamily = await Family.create({
                users_id: [inviter._id, newMember._id],
            });
            const populatedFamily = await Family.findById(newFamily._id).populate("users_id", "chat_id name user_id_telegram");
            const chatIds = populatedFamily.users_id
                .map((u) => u.chat_id)
                .filter(Boolean);
            return {
                success: true,
                message: "Семья успешно создана! 🎉 Вы теперь вместе!",
                family: populatedFamily,
                chatIds,
            };
        }
        const updatedFamily = await Family.findOneAndUpdate({
            _id: inviterFamily._id,
            users_id: { $all: [inviter._id], $ne: newMember._id },
            $expr: {
                $lt: [{ $size: "$users_id" }, 3],
            },
        }, {
            $addToSet: {
                users_id: newMember._id,
            },
        }, { new: true });
        if (!updatedFamily) {
            return {
                success: false,
                message: "Не удалось присоединиться к семье. Возможно, все места уже заняты.",
            };
        }
        const populatedFamily = await Family.findById(updatedFamily._id).populate("users_id", "chat_id name user_id_telegram");
        const chatIds = populatedFamily.users_id
            .map((u) => u.chat_id)
            .filter(Boolean);
        return {
            success: true,
            message: "Вы успешно присоединились к семье! 🎉",
            family: updatedFamily,
            chatIds
        };
    }
    catch (error) {
        console.error("ComeToFamily error:", error);
        return {
            success: false,
            message: "Произошла ошибка при вступлении в семью. Попробуйте немного позже.",
        };
    }
};
export const DeleteFromFamily = async (userID) => {
    try {
        const user = await User.findOne({ id: userID })
            .select("_id id name surname user_id_telegram")
            .lean();
        if (!user) {
            return {
                success: false,
                message: "Пользователь не найден.",
            };
        }
        const existingFamily = await Family.findOne({
            users_id: user._id,
        });
        if (!existingFamily) {
            return {
                success: false,
                message: "Вы не состоите в семье.",
            };
        }
        const updatedFamily = await Family.findByIdAndUpdate(existingFamily._id, {
            $pull: {
                users_id: user._id,
            },
        }, { returnDocument: "after" });
        if (!updatedFamily) {
            return {
                success: false,
                message: "Не удалось обновить семью.",
            };
        }
        if (updatedFamily.users_id.length <= 1) {
            await Family.findByIdAndDelete(updatedFamily._id);
            return {
                success: true,
                message: "Вы покинули семью. Семья удалена, так как участников не осталось.",
                family: null,
            };
        }
        return {
            success: true,
            message: "Вы успешно покинули семью.",
            family: updatedFamily,
        };
    }
    catch (error) {
        console.error("DeleteFromFamily error:", error);
        return {
            success: false,
            message: "Не удалось покинуть семью. Попробуйте позже.",
        };
    }
};
//# sourceMappingURL=Family.request.js.map