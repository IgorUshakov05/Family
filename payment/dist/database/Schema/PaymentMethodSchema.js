"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentMethod = exports.PaymentMethodType = void 0;
const mongoose_1 = require("mongoose");
var PaymentMethodType;
(function (PaymentMethodType) {
    PaymentMethodType["bank_card"] = "bank_card";
    PaymentMethodType["yoo_money"] = "yoo_money";
    PaymentMethodType["sberbank"] = "sberbank";
    PaymentMethodType["tinkoff_bank"] = "tinkoff_bank";
    PaymentMethodType["qiwi"] = "qiwi";
    PaymentMethodType["sbp"] = "sbp";
})(PaymentMethodType || (exports.PaymentMethodType = PaymentMethodType = {}));
const PaymentMethodSchema = new mongoose_1.Schema({
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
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
exports.PaymentMethod = (0, mongoose_1.model)("PaymentMethod", PaymentMethodSchema);
//# sourceMappingURL=PaymentMethodSchema.js.map