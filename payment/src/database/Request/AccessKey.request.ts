import Access from "../Schema/AccessSchema.js";
import { Types } from "mongoose";

const remove_keys = async (user_ids: Types.ObjectId[]) => {
  const result = await Access.deleteMany({
    user: { $in: user_ids },
  });

  console.log(`[remove_keys] Удалено ключей: ${result.deletedCount}`);

  return result.deletedCount;
};

export default remove_keys;