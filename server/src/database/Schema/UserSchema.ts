import { Schema, model, Document } from "mongoose";
import { v4 as uuidv4 } from "uuid";
export interface IUser extends Document {
  id: string;
  login: string;
  password: string;
  surname: string | undefined;
  avatar: string | undefined;
  name: string | undefined;
  chat_id: number;
  user_id_telegram: string | undefined;
}

const UserSchema = new Schema<IUser>(
  {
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
  },
  {
    timestamps: true,
  },
);

const User = model<IUser>("User", UserSchema);

export default User;
