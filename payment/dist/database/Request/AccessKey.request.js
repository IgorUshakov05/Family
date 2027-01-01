"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove_keys = void 0;
const AccessSchema_js_1 = __importDefault(require("../Schema/AccessSchema.js"));
const remove_keys = async (user_ids) => {
    const keys = await AccessSchema_js_1.default.find({
        user: { $in: user_ids },
    });
    if (!keys.length)
        return [];
    await AccessSchema_js_1.default.deleteMany({
        _id: { $in: keys.map(key => key._id) },
    });
    console.log(keys);
    console.log(`[remove_keys] Удалено ключей: ${keys.length}`);
    return keys;
};
exports.remove_keys = remove_keys;
//# sourceMappingURL=AccessKey.request.js.map