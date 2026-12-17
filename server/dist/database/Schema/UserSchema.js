import { Schema, model } from "mongoose";
import { v4 as uuidv4 } from "uuid";
const UserSchema = new Schema({
    id: {
        type: String,
        default: () => uuidv4(),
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
const User = model("User", UserSchema);
export default User;
//# sourceMappingURL=UserSchema.js.map