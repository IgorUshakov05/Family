import { model, Schema } from "mongoose";
import { v4 } from "uuid";
const PaymentSchema = new Schema({
    id: { type: String, default: v4() },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    payment_method_id: { type: String, required: true, ref: "PaymentMethod" },
    paid: { type: Boolean, required: true },
    amount: { type: Number, required: true },
    createdAt: { type: Date, required: true },
    isAuto: { type: Boolean, default: false },
}, { timestamps: true });
export const Payment = model("Payment", PaymentSchema);
//# sourceMappingURL=PaymentSchema.js.map