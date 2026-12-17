export interface PaymentData {
    id: string;
    status: "pending" | "waiting_for_capture" | "succeeded" | "canceled";
    amount: {
        value: string;
        currency: "RUB" | "USD" | "EUR";
    };
    description: string;
    payment_method?: {
        id: string;
        type: string;
        saved: boolean;
        title?: string;
        card?: {
            first6?: string;
            last4?: string;
            expiry_month?: string;
            expiry_year?: string;
            card_type?: string;
        };
    };
    confirmation?: {
        type: "redirect";
        confirmation_url: string;
    };
    created_at: string;
    paid: boolean;
    test: boolean;
    metadata?: {
        chat_id?: number;
        isAutoPay?: boolean;
        [key: string]: any;
    };
}
export type CreatePayResult = {
    success: true;
    message: string;
    payment: PaymentData;
} | {
    success: false;
    message: string;
    payment: null;
};
/**
 * Первый платеж.
 * Пользователь подтверждает оплату и привязывает карту.
 */
export declare const create_pay: (amount: number, chat_id: number, isAutoPay: boolean, idempotenceKey: string, email: string) => Promise<CreatePayResult>;
export declare const create_auto_pay: (amount: number, chat_id: number, payment_method_id: string, idempotenceKey: string, email: string) => Promise<CreatePayResult>;
export declare const get_payment: (payment_id: string) => Promise<PaymentData>;
export declare const generateIdempotenceKey: () => string;
//# sourceMappingURL=payments.methods.d.ts.map