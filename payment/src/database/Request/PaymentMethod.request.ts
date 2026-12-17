import { PaymentMethod } from "../Schema/PaymentMethodSchema.js";
import type { Types } from "mongoose";

interface AggUser {
  _id: Types.ObjectId;
  id: string;
  login: string;
  chat_id: number;
  name?: string;
  surname?: string;
  avatar?: string;
  user_id_telegram?: string | null;
}

interface AggFamily {
  _id: string;
  users_id: Types.ObjectId[];
  lastUsedAt?: Date;
  revokedAt?: Date | null;
  createdAt: Date;
}

export interface PayTodayWithFamily {
  _id: Types.ObjectId;
  user: AggUser;
  familySize: number;
  next_payment_date: Date;
  payment_method_id: string;
  saved: boolean;
  type: string;
  account_number?: string;
}
export enum PaymentDay {
  YESTERDAY = -1,
  TODAY = 0,
  TOMORROW = 1,
  AFTER_TOMORROW = 2,
}
export async function getPayWithFamily(
  daysOffset: PaymentDay,
): Promise<PayTodayWithFamily[]> {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + daysOffset);

  const startOfDay = new Date(targetDate);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(targetDate);
  endOfDay.setHours(23, 59, 59, 999);

  return PaymentMethod.aggregate<PayTodayWithFamily>([
    {
      $match: {
        next_payment_date: {
          $gte: startOfDay,
          $lte: endOfDay,
        },
      },
    },

    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },

    {
      $lookup: {
        from: "families",
        localField: "user._id",
        foreignField: "users_id",
        as: "family",
      },
    },
    { $unwind: { path: "$family", preserveNullAndEmptyArrays: true } },

    {
      $addFields: {
        familySize: {
          $cond: [
            { $isArray: "$family.users_id" },
            { $size: "$family.users_id" },
            1,
          ],
        },
      },
    },

    {
      $project: {
        user: 1,
        family: 1,
        familySize: 1,
        next_payment_date: 1,
        payment_method_id: 1,
        saved: 1,
        type: 1,
        account_number: 1,
      },
    },
  ]);
}
