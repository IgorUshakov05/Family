import Access from "../Schema/AccessSchema.js";
import { Types } from "mongoose";

export const remove_keys = async (user_ids: Types.ObjectId[]) => {
  const keys = await Access.find({
    user: { $in: user_ids },
  });

  if (!keys.length) return [];

  await Access.deleteMany({
    _id: { $in: keys.map(key => key._id) },
  });
  console.log(keys)
  console.log(`[remove_keys] Удалено ключей: ${keys.length}`);

  return keys;
};
