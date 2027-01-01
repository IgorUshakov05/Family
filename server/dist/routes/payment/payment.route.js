import express from "express";
import dayjs from "dayjs";
import { create_payment } from "../../database/Request/Payment.request.js";
import { create_payment_method } from "../../database/Request/PaymentMethod.request.js";
import { create_access, get_server_with_fewest_users, } from "../../database/Request/Access.request.js";
import { income_payment, send_message } from "../../bot/message/payment.js";
import { GetUserLoginOfChatID } from "../../database/Request/User.request.js";
import Server from "../../servers/index.js";
import { decrypt } from "../../service/encryption.service.js";
const router_payment = express.Router();
router_payment.post("/payment/webhook", async (req, res) => {
    try {
        const body = req.body;
        // Обрабатываем только успешную оплату
        if (body.event !== "payment.succeeded") {
            return res.sendStatus(200);
        }
        const payment = body.object;
        if (!payment.paid || payment.status !== "succeeded") {
            return res.sendStatus(200);
        }
        const chatId = Number(payment.metadata?.chat_id);
        if (!Number.isSafeInteger(chatId)) {
            console.error("Invalid chat_id:", payment.metadata?.chat_id);
            return res.sendStatus(200);
        }
        console.log("Payment succeeded:", {
            paymentId: payment.id,
            amount: payment.amount.value,
            chatId,
        });
        // 1. Сохраняем платёж
        await create_payment({
            amount: Number(payment.amount.value),
            chat_id: chatId,
            paid: payment.paid,
            payment_method_id: payment.id,
            status: payment.status,
            isAuto: payment.metadata?.isAutoPay === "true",
        });
        // 2. Сохраняем способ оплаты
        if (!payment.payment_method) {
            throw new Error("Payment method is missing");
        }
        const { next_payment_date } = await create_payment_method({
            chat_id: chatId,
            data: {
                payment_method_id: payment.payment_method.id,
                saved: payment.payment_method.saved,
                type: payment.payment_method.type,
                account_number: payment.payment_method.account_number,
                card: {
                    card_type: payment.payment_method.card?.card_type,
                    first6: payment.payment_method.card?.first6,
                    last4: payment.payment_method.card?.last4,
                    expiry_month: payment.payment_method.card?.expiry_month,
                    expiry_year: payment.payment_method.card?.expiry_year,
                },
            },
        });
        // 3. Получаем пользователя
        const user = await GetUserLoginOfChatID(chatId);
        if (!user) {
            throw new Error(`User not found. chatId: ${chatId}`);
        }
        const freeServer = await get_server_with_fewest_users();
        console.log(freeServer);
        if (!freeServer) {
            throw new Error("No available VPN servers");
        }
        const secret = decrypt(freeServer.secretEncrypted);
        const server = new Server(freeServer.host, freeServer.apiPort, secret);
        try {
            await server.deleteUser(user.login);
        }
        catch (error) {
            console.log(error);
        }
        const newKey = await server.createUser(user.login);
        console.log(newKey);
        if (!newKey.success) {
            throw new Error(`VPN user creation failed: ${newKey.message}`);
        }
        // 7. Сохраняем доступ в MongoDB
        const savedAccess = await create_access({
            login: user.login,
            server: freeServer._id,
            user: user._id,
            inboundTag: newKey.user.inboundTag,
            uuid: newKey.user.uuid,
        });
        console.log("VPN access created:", {
            user: user.login,
            server: freeServer.host,
            accessId: savedAccess._id,
        });
        // 8. Отправляем сообщение пользователю
        try {
            const message = income_payment(Number(payment.amount.value), dayjs(next_payment_date).format("DD.MM.YYYY"), payment.payment_method.saved);
            const sent = await send_message(chatId, message);
            if (!sent) {
                console.error("Failed to send payment message:", chatId);
            }
        }
        catch (error) {
            console.error("Telegram notification error:", error);
        }
        return res.sendStatus(200);
    }
    catch (error) {
        console.error("YooKassa webhook error:", error);
        // YooKassa сможет повторить отправку webhook
        return res.sendStatus(500);
    }
});
export default router_payment;
//# sourceMappingURL=payment.route.js.map