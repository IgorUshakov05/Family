"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.find_payment = exports.create_payment = void 0;
const PaymentSchema_js_1 = require("../Schema/PaymentSchema.js");
const UserSchema_js_1 = __importDefault(require("../Schema/UserSchema.js"));
const create_payment = async ({ chat_id, amount, paid, payment_method_id, isAuto, status, }) => {
    try {
        const user = await UserSchema_js_1.default.findOne({ chat_id });
        if (!user) {
            return { success: false, message: "Пользователь не найден" };
        }
        const new_payment = await PaymentSchema_js_1.Payment.create({
            userId: user._id,
            payment_method_id,
            status,
            paid,
            isAuto,
            createdAt: new Date(),
            amount,
        });
        return {
            success: true,
            message: "Платёж успешно создан",
            payment: new_payment,
        };
    }
    catch (error) {
        console.error("Ошибка при создании платежа:", error);
        return {
            success: false,
            message: error.message || "Ошибка при создании платежа",
        };
    }
};
exports.create_payment = create_payment;
const find_payment = async ({ payment_method_id, }) => {
    try {
        const payment = await PaymentSchema_js_1.Payment.findOne({ payment_method_id });
        return payment;
    }
    catch (error) {
        console.error("Ошибка при создании платежа:", error);
        return {
            success: false,
            message: error.message || "Ошибка при создании платежа",
        };
    }
};
exports.find_payment = find_payment;
//# sourceMappingURL=Payment.request.js.map