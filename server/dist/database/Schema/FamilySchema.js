import mongoose, { Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";
const FamilySchema = new Schema({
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
}, {
    timestamps: {
        createdAt: true,
        updatedAt: false,
    },
});
export const Family = mongoose.model("Family", FamilySchema);
//# sourceMappingURL=FamilySchema.js.map