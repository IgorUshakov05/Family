"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const AccessUserSchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        default: (0, uuid_1.v4)(),
    },
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    server: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Server",
        required: true,
    },
    login: {
        type: String,
        required: true,
    },
    uuid: {
        type: String,
        required: true,
    },
    inboundTag: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});
// Один UUID не может повторяться на одном сервере
AccessUserSchema.index({ server: 1, uuid: 1 }, { unique: true });
// Один email не может повторяться на одном сервере
AccessUserSchema.index({ server: 1, email: 1 }, { unique: true });
// Получение всех подключений пользователя
AccessUserSchema.index({ user: 1 });
exports.default = (0, mongoose_1.model)("Access", AccessUserSchema);
//# sourceMappingURL=AccessSchema.js.map