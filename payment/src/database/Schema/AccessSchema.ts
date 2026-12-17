import { Schema, model, Types } from "mongoose";
import { v4 } from "uuid";

export interface IAccess {
  id: string;
  _id: Types.ObjectId;
  user: Types.ObjectId;
  server: Types.ObjectId;

  login: string;
  uuid: string;
  inboundTag: string;

  status: "active" | "disabled";

  createdAt: Date;
  updatedAt: Date;
}

const AccessUserSchema = new Schema<IAccess>(
  {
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
  },
  {
    timestamps: true,
  },
);

// Один UUID не может повторяться на одном сервере
AccessUserSchema.index({ server: 1, uuid: 1 }, { unique: true });

// Один email не может повторяться на одном сервере
AccessUserSchema.index({ server: 1, email: 1 }, { unique: true });

// Получение всех подключений пользователя
AccessUserSchema.index({ user: 1 });

export default model<IAccess>("Access", AccessUserSchema);
