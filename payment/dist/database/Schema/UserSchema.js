"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const UserSchema = new mongoose_1.Schema({
    id: {
        type: String,
        default: () => (0, uuid_1.v4)(),
        required: true,
        unique: true,
        trim: true,
    },
    login: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    surname: {
        type: String,
    },
    avatar: {
        type: String,
        require: false,
        default: "",
    },
    name: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    chat_id: {
        type: Number,
        required: true,
        unique: true,
        trim: true,
    },
    user_id_telegram: {
        type: String,
        default: null,
        unique: true,
        sparse: true,
    },
}, {
    timestamps: true,
});
const User = (0, mongoose_1.model)("User", UserSchema);
exports.default = User;
//# sourceMappingURL=UserSchema.js.map