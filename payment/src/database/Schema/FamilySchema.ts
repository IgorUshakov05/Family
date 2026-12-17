import mongoose, { Schema, Types } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IFamily {
  _id: string;
  users_id: Types.ObjectId[];
  createdAt: Date;
  lastUsedAt?: Date;
  revokedAt?: Date | null;
}

const FamilySchema = new Schema<IFamily>(
  {
    _id: {
      type: String,
      default: () => uuidv4(),
    },

    users_id: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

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

export const Family = mongoose.model<IFamily>("Family", FamilySchema);
