"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserKeysAndServer = void 0;
const AccessSchema_js_1 = __importDefault(require("../Schema/AccessSchema.js"));
const ServersSchema_js_1 = __importDefault(require("../Schema/ServersSchema.js"));
const getUserKeysAndServer = async (user_ids) => {
    try {
        const accessKeysAndServer = await AccessSchema_js_1.default.find({
            user: { $in: user_ids },
        }).populate({ path: "server", model: ServersSchema_js_1.default });
        console.log(accessKeysAndServer);
        return accessKeysAndServer;
    }
    catch (error) {
        console.error("[getUserKeysAndServer] Ошибка получения ключей:", error);
        throw error;
    }
};
exports.getUserKeysAndServer = getUserKeysAndServer;
//# sourceMappingURL=User.request.js.map