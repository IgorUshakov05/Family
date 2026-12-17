"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.create_pay = void 0;
const axios_1 = __importDefault(require("axios"));
const uuid_1 = require("uuid");
const conf_js_1 = __importDefault(require("./conf/conf.js"));
const create_pay = async (amount, chat_id, isAutoPay, email) => {
    try {
        const idempotenceKey = (0, uuid_1.v4)();
        const receipt = {
            customer: {
                email,
            },
            items: [
                {
                    description: "Доступ Family",
                    quantity: "1.00",
                    amount: {
                        value: amount.toFixed(2),
                        currency: "RUB",
                    },
                    vat_code: 1,
                    payment_mode: "full_payment",
                    payment_subject: "service",
                },
            ],
            tax_system_code: 6,
        };
        const response = await axios_1.default.post("https://api.yookassa.ru/v3/payments", {
            amount: {
                value: amount.toFixed(2),
                currency: "RUB",
            },
            capture: true,
            confirmation: {
                type: "redirect",
                return_url: `https://t.me/${conf_js_1.default.BOT_TAG}`,
            },
            description: `Пополнение баланса на ${amount} руб.`,
            receipt,
            metadata: { chat_id, isAutoPay },
        }, {
            auth: {
                username: conf_js_1.default.SHOP_ID,
                password: conf_js_1.default.YOOUKASSA_SECKRET_KEY,
            },
            headers: {
                "Idempotence-Key": idempotenceKey,
                "Content-Type": "application/json",
            },
        });
        const payment = response.data;
        return {
            success: true,
            payment,
            message: "Платёж успешно создан.",
        };
    }
    catch (error) {
        console.error("❌ Ошибка при создании платежа:", error.response?.data || error.message);
        return {
            success: false,
            payment: null,
            message: error.response?.data?.description ||
                "Ошибка при создании платежа. Попробуйте позже.",
        };
    }
};
exports.create_pay = create_pay;
//# sourceMappingURL=payments.methods.js.map