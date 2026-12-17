import express from "express";
import { LoginUser } from "../../database/Request/User.request.js";
import { tokenService } from "../../service/jwt.service.js";
import { loginValidator } from "../../validators/auth.validator.js";
import { validate } from "../../middleware/validate.middleware.js";
import { SetRefreshToken } from "../../database/Request/Token.request.js";
const router_auth = express.Router();
router_auth.post("/login", loginValidator, validate, async (req, res) => {
    try {
        const { login, password } = req.body;
        if (!login || !password) {
            return res.status(400).json({
                success: false,
                message: "Введите логин и пароль",
            });
        }
        const user = await LoginUser({ login, password });
        if (!user.success) {
            return res.status(404).json({ success: false, message: user.message });
        }
        const accessToken = await tokenService.signAccess(user.data.id, user.data.login);
        const refreshToken = await tokenService.generateRefresh();
        await SetRefreshToken({
            refreshToken,
            user_id: user.data._id,
        });
        return res.status(200).json({
            success: true,
            message: "Авторизация успешна",
            tokens: { access: accessToken, refresh: refreshToken },
            user: {
                id: user.data.id,
                login: user.data.login,
                name: user.data.name,
                surname: user.data.surname,
            },
        });
    }
    catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            success: false,
            message: "Внутренняя ошибка сервера",
        });
    }
});
export default router_auth;
//# sourceMappingURL=auth.router.js.map