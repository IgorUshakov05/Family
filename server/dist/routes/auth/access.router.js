import express from "express";
import { tokenService } from "../../service/jwt.service.js";
import { FindUserByRefreshToken } from "../../database/Request/Token.request.js";
const router_access_reset = express.Router();
router_access_reset.post("/reset_access", async (req, res) => {
    try {
        const { refresh, user_id } = req.body;
        if (!refresh || !user_id) {
            return res.status(401).json({
                message: "Refresh token отсутствует",
            });
        }
        const refreshTokenHash = tokenService.hashRefresh(refresh);
        const user = await FindUserByRefreshToken(refreshTokenHash, user_id);
        if (!user.success) {
            throw Error(user.message);
        }
        const newAccessToken = await tokenService.signAccess(user.id, user.login);
        return res.status(200).json({
            success: true,
            id: user.id,
            message: "Токен обновился",
            tokens: { access: newAccessToken },
        });
    }
    catch (error) {
        console.error("Reset access error:", error);
        return res.status(500).json({
            success: false,
            message: "Внутренняя ошибка сервера",
        });
    }
});
export default router_access_reset;
//# sourceMappingURL=access.router.js.map