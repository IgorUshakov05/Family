import { PaymentMethodType } from "./PaymentMethodSchema.js";
export type YooKassaCurrency = "RUB" | "USD" | "EUR";
export type YooKassaPaymentStatus = "pending" | "waiting_for_capture" | "succeeded" | "canceled";
export type YooKassaWebhookEvent = "payment.waiting_for_capture" | "payment.succeeded" | "payment.canceled" | "refund.succeeded";
export interface YooKassaMoney {
    value: string;
    currency: YooKassaCurrency;
}
export interface YooKassaPaymentMethod {
    type: PaymentMethodType;
    id: string;
    saved: boolean;
    status?: string;
    title?: string;
    account_number?: string;
    card?: {
        first6?: string;
        last4?: string;
        expiry_month?: string;
        expiry_year?: string;
        card_type?: string;
        issuer_country?: string;
        issuer_name?: string;
    };
}
export interface YooKassaMetadata {
    chat_id: string | number;
    isAutoPay: "true" | "false";
    [key: string]: unknown;
}
export interface YooKassaAuthorizationDetails {
    rrn?: string;
    auth_code?: string;
    three_d_secure?: {
        applied: boolean;
    };
}
export interface YooKassaPaymentObject {
    id: string;
    status: YooKassaPaymentStatus;
    amount: YooKassaMoney;
    income_amount?: YooKassaMoney;
    description?: string;
    recipient: {
        account_id: string;
        gateway_id: string;
    };
    payment_method: YooKassaPaymentMethod;
    captured_at?: string;
    created_at: string;
    test: boolean;
    refunded_amount?: YooKassaMoney;
    paid: boolean;
    refundable: boolean;
    metadata: YooKassaMetadata;
    authorization_details?: YooKassaAuthorizationDetails;
}
export interface YooKassaWebhookBody {
    type: "notification";
    event: YooKassaWebhookEvent;
    object: YooKassaPaymentObject;
}
//# sourceMappingURL=Yookassa.d.ts.map