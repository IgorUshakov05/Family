import { Schema, model } from "mongoose";
import { v4 } from "uuid";
const AccessUserSchema = new Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        default: v4(),
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    server: {
        type: Schema.Types.ObjectId,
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
export default model("Access", AccessUserSchema);
//# sourceMappingURL=AccessSchema.js.map