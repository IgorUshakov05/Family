"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AccessSchema_js_1 = __importDefault(require("../Schema/AccessSchema.js"));
const remove_keys = async (user_ids) => {
    const result = await AccessSchema_js_1.default.deleteMany({
        user: { $in: user_ids },
    });
    console.log(`[remove_keys] Удалено ключей: ${result.deletedCount}`);
    return result.deletedCount;
};
exports.default = remove_keys;
//# sourceMappingURL=AccessKey.request.js.map