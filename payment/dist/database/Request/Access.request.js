"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.user_access = exports.get_server_with_fewest_users = exports.create_access = void 0;
const AccessSchema_js_1 = __importDefault(require("../Schema/AccessSchema.js"));
const ServersSchema_js_1 = __importDefault(require("../Schema/ServersSchema.js"));
const UserSchema_js_1 = __importDefault(require("../Schema/UserSchema.js"));
const create_access = async (data) => {
    const existingAccess = await AccessSchema_js_1.default.findOne({
        server: data.server,
        login: data.login,
    });
    console.log(data.uuid);
    if (existingAccess) {
        existingAccess.set(data);
        await existingAccess.save();
        return existingAccess;
    }
    return AccessSchema_js_1.default.create(data);
};
exports.create_access = create_access;
const get_server_with_fewest_users = async () => {
    const servers = await ServersSchema_js_1.default.aggregate([
        {
            $lookup: {
                from: AccessSchema_js_1.default.collection.name,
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
exports.get_server_with_fewest_users = get_server_with_fewest_users;
const user_access = async (id) => {
    try {
        const user = await UserSchema_js_1.default.findOne({ id });
        if (!user) {
            return {
                success: false,
                message: "Пользователь не найден",
            };
        }
        const access = await AccessSchema_js_1.default.findOne({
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
exports.user_access = user_access;
//# sourceMappingURL=Access.request.js.map