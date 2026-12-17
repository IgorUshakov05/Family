import express from "express";
import { tokenService } from "../../service/jwt.service.js";
import { PrepareAcessKey } from "../../service/prepareKey.service.js";
import { day_lost_user, find_payment_method } from "../../database/Request/PaymentMethod.request.js";
const router_keys = express.Router();
router_keys.get("/keys", async (req, res) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith("Bearer")) {
            return res.status(401).json({
                message: "Access token отсутствует",
            });
        }
        const accessToken = authorization.split(" ")[1];
        const decodeAccess = await tokenService.verifyAccess(accessToken);
        if (!decodeAccess.success) {
            return res.status(401).json(decodeAccess);
        }
        // Проверка оплаты
        const payment_method = await find_payment_method({
            user_id: decodeAccess.user_id,
        });
        if (!payment_method.success) {
            return res.status(405).json({
                success: payment_method.success,
                message: payment_method.message,
            });
        }
        console.log(payment_method);
        let key = await PrepareAcessKey(decodeAccess.user_id);
        console.log(key);
        return res.status(200).json(key);
    }
    catch (error) {
        return res.status(401).json({
            status: false,
            message: "Недействительный или просроченный Access Token",
        });
    }
});
router_keys.get("/day", async (req, res) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith("Bearer")) {
            return res.status(401).json({
                message: "Access token отсутствует",
            });
        }
        const accessToken = authorization.split(" ")[1];
        const decodeAccess = await tokenService.verifyAccess(accessToken);
        if (!decodeAccess.success) {
            return res.status(401).json(decodeAccess);
        }
        // Проверка оплаты
        const payment_method = await day_lost_user({
            user_id: decodeAccess.user_id,
        });
        if (!payment_method.success) {
            return res.status(405).json({
                success: payment_method.success,
                message: payment_method.message,
            });
        }
        return res.status(200).json(payment_method);
    }
    catch (error) {
        return res.status(401).json({
            status: false,
            message: "Недействительный или просроченный Access Token",
        });
    }
});
export default router_keys;
//# sourceMappingURL=keys.route.js.map