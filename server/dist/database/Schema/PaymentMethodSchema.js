import { model, Schema } from "mongoose";
export var PaymentMethodType;
(function (PaymentMethodType) {
    PaymentMethodType["bank_card"] = "bank_card";
    PaymentMethodType["yoo_money"] = "yoo_money";
    PaymentMethodType["sberbank"] = "sberbank";
    PaymentMethodType["tinkoff_bank"] = "tinkoff_bank";
    PaymentMethodType["qiwi"] = "qiwi";
    PaymentMethodType["sbp"] = "sbp";
})(PaymentMethodType || (PaymentMethodType = {}));
const PaymentMethodSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    payment_method_id: {
        type: String,
        required: true,
        unique: true,
    },
    next_payment_date: {
        type: Date,
        required: true,
    },
    type: {
        type: String,
        enum: Object.values(PaymentMethodType),
        required: true,
    },
    saved: {
        type: Boolean,
        required: true,
        default: false,
    },
    account_number: String,
    card: {
        first6: String,
        last4: String,
        card_type: String,
        expiry_month: String,
        expiry_year: String,
    },
}, {
    timestamps: true,
});
PaymentMethodSchema.index({ user: 1, isActive: 1 });
export const PaymentMethod = model("PaymentMethod", PaymentMethodSchema);
//# sourceMappingURL=PaymentMethodSchema.js.map