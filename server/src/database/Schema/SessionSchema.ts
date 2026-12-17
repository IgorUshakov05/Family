import mongoose, { Schema } from "mongoose";
import { Types } from "mongoose";


export interface IUserSession {
  userId: Types.ObjectId;
  refreshTokenHash: string;
  deviceName?: string;

  expiresAt: Date;
  createdAt: Date;
  lastUsedAt?: Date;

  revokedAt?: Date | null;
}

const UserSessionSchema = new Schema<IUserSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    refreshTokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },

    deviceName: {
      type: String,
      default: "Unknown device",
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    lastUsedAt: {
      type: Date,
    },

    revokedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

UserSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const UserSession = mongoose.model<IUserSession>(
  "UserSession",
  UserSessionSchema,
);
