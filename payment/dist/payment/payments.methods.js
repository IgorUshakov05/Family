"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateIdempotenceKey = exports.get_payment = exports.create_auto_pay = exports.create_pay = void 0;
const axios_1 = __importDefault(require("axios"));
const uuid_1 = require("uuid");
const conf_js_1 = __importDefault(require("../conf/conf.js"));
const API = "https://api.yookassa.ru/v3";
const auth = {
    username: conf_js_1.default.SHOP_ID,
    password: conf_js_1.default.YOOUKASSA_SECKRET_KEY,
};
const headers = (key) => ({
    "Idempotence-Key": key,
    "Content-Type": "application/json",
});
const createReceipt = (amount, email, description) => ({
    customer: { email },
    items: [
        {
            description,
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
});
/**
 * Первый платеж.
 * Пользователь подтверждает оплату и привязывает карту.
 */
const create_pay = async (amount, chat_id, isAutoPay, idempotenceKey, email) => {
    try {
        const response = await axios_1.default.post(`${API}/payments`, {
            amount: {
                value: amount.toFixed(2),
                currency: "RUB",
            },
            capture: true,
            save_payment_method: isAutoPay,
            confirmation: {
                type: "redirect",
                return_url: `https://t.me/${conf_js_1.default.BOT_TAG}`,
            },
            description: `Оплата доступа Family на ${amount} руб.`,
            receipt: createReceipt(amount, email, "Оплата доступа Family"),
            metadata: {
                chat_id,
                isAutoPay,
            },
        }, {
            auth,
            headers: headers(idempotenceKey),
        });
        return {
            success: true,
            payment: response.data,
            message: "Платеж успешно создан.",
        };
    }
    catch (error) {
        console.error("YooKassa create_pay:", error.response?.data || error.message);
        return {
            success: false,
            payment: null,
            message: error.response?.data?.description ||
                "Не удалось создать платеж.",
        };
    }
};
exports.create_pay = create_pay;
const create_auto_pay = async (amount, chat_id, payment_method_id, idempotenceKey, email) => {
    try {
        const response = await axios_1.default.post(`${API}/payments`, {
            amount: {
                value: amount.toFixed(2),
                currency: "RUB",
            },
            capture: true,
            payment_method_id,
            description: `Автопродление Family на ${amount} руб.`,
            receipt: createReceipt(amount, email, "Автоматическое продление доступа Family"),
            metadata: {
                chat_id,
                isAutoPay: true,
            },
        }, {
            auth,
            headers: headers(idempotenceKey),
        });
        return {
            success: true,
            payment: response.data,
            message: "Автоплатеж создан.",
        };
    }
    catch (error) {
        console.error("YooKassa create_auto_pay:", error.response?.data || error.message);
        return {
            success: false,
            payment: null,
            message: error.response?.data?.description ||
                "Ошибка автоматического списания.",
        };
    }
};
exports.create_auto_pay = create_auto_pay;
const get_payment = async (payment_id) => {
    const response = await axios_1.default.get(`${API}/payments/${payment_id}`, { auth });
    return response.data;
};
exports.get_payment = get_payment;
const generateIdempotenceKey = () => (0, uuid_1.v4)();
exports.generateIdempotenceKey = generateIdempotenceKey;
//# sourceMappingURL=payments.methods.js.map