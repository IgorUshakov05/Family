export interface PaymentData {
    id: string;
    status: "pending" | "waiting_for_capture" | "succeeded" | "canceled";
    amount: {
        value: string;
        currency: "RUB" | "USD" | "EUR";
    };
    description: string;
    recipient: {
        account_id: string;
        gateway_id: string;
    };
    created_at: string;
    confirmation: {
        type: "redirect";
        confirmation_url: string;
    };
    test: boolean;
    paid: boolean;
    refundable: boolean;
    metadata?: {
        chat_id?: string | number;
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
export declare const create_pay: (amount: number, chat_id: number, isAutoPay: boolean, email: string) => Promise<CreatePayResult>;
//# sourceMappingURL=payments.methods.d.ts.map