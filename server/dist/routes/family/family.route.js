import express from "express";
import { DeleteFromFamily, FindUSerFamily, } from "../../database/Request/Family.request.js";
import { tokenService } from "../../service/jwt.service.js";
const router_family = express.Router();
router_family.get("/family", async (req, res) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith("Bearer")) {
            return res.status(401).json({
                message: "Access token отсутствует",
            });
        }
        const accessToken = authorization.split(" ")[1];
        const decodeAccess = await tokenService.verifyAccess(accessToken);
        if (!decodeAccess.success)
            throw Error("Ошибка дешифровки");
        const family = await FindUSerFamily(decodeAccess.user_id);
        if (family)
            if (!family) {
                return res.status(404).json({
                    message: "Семья не найдена",
                });
            }
        return res.status(200).json(family);
    }
    catch (error) {
        console.error("Family error:", error);
        return res.status(401).json({
            message: "Недействительный или просроченный Access Token",
        });
    }
});
router_family.delete("/family", async (req, res) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith("Bearer")) {
            return res.status(401).json({
                message: "Access token отсутствует",
            });
        }
        const accessToken = authorization.split(" ")[1];
        const decodeAccess = await tokenService.verifyAccess(accessToken);
        if (!decodeAccess.success)
            throw Error("Ошибка дешифровки");
        const family = await DeleteFromFamily(decodeAccess.user_id);
        if (!family.success) {
            if (!family.family) {
                return res.status(404).json({
                    message: family.message,
                });
            }
        }
        return res.status(200).json(family);
    }
    catch (error) {
        return res.status(401).json({
            message: "Недействительный или просроченный Access Token",
        });
    }
});
export default router_family;
//# sourceMappingURL=family.route.js.map