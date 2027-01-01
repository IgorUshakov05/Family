import Access from "../Schema/AccessSchema.js";
import ServersSchema from "../Schema/ServersSchema.js";
import User from "../Schema/UserSchema.js";
export const create_access = async (data) => {
    try {
        // Ищем существующий доступ по уникальному идентификатору
        const existingById = await Access.findOne({
            id: data.id,
        });
        if (existingById) {
            existingById.set(data);
            await existingById.save();
            return existingById;
        }
        // Ищем доступ конкретного пользователя на сервере
        const existingAccess = await Access.findOne({
            server: data.server,
            login: data.login,
        });
        if (existingAccess) {
            existingAccess.set(data);
            await existingAccess.save();
            return existingAccess;
        }
        return await Access.create(data);
    }
    catch (error) {
        // Защита от гонки при параллельном создании
        if (error?.code === 11000) {
            const existingAccess = await Access.findOne({
                server: data.server,
                login: data.login,
            });
            if (existingAccess) {
                existingAccess.set(data);
                await existingAccess.save();
                return existingAccess;
            }
        }
        throw error;
    }
};
export const get_server_with_fewest_users = async () => {
    const servers = await ServersSchema.aggregate([
        {
            $lookup: {
                from: Access.collection.name,
                let: { serverId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ["$server", "$$serverId"] },
                                    { $eq: ["$status", "active"] },
                                ],
                            },
                        },
                    },
                    { $count: "count" },
                ],
                as: "accessCount",
            },
        },
        {
            $addFields: {
                currentUsers: {
                    $ifNull: [{ $arrayElemAt: ["$accessCount.count", 0] }, 0],
                },
            },
        },
        {
            $match: {
                $expr: {
                    $lt: ["$currentUsers", { $ifNull: ["$maxUsers", 5] }],
                },
            },
        },
        {
            $sort: {
                currentUsers: 1,
                createdAt: 1,
            },
        },
        { $limit: 1 },
    ]);
    return servers[0] ?? null;
};
export const user_access = async (id) => {
    try {
        const user = await User.findOne({ id });
        if (!user) {
            return {
                success: false,
                message: "Пользователь не найден",
            };
        }
        const access = await Access.findOne({
            user: user._id,
        }).populate("server");
        if (!access) {
            return {
                success: false,
                message: "Оплатите доступ в нашем боте",
            };
        }
        const serverData = access.server;
        const link = {
            uuid: access.uuid,
            port: 443,
            serverName: serverData.serverName,
            publicKey: serverData.publicKey,
            host: serverData.host,
            shortId: serverData.shortId,
            name: user.login,
        };
        return {
            success: true,
            link,
        };
    }
    catch (error) {
        console.error("user_access error:", error);
        return {
            success: false,
            message: error instanceof Error ? error.message : "Ошибка получения VPN-доступа",
        };
    }
};
//# sourceMappingURL=Access.request.js.map