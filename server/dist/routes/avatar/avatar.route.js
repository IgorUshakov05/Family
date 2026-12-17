import express from "express";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { GetPhotoUser } from "../../database/Request/User.request.js";
import { GetAvatarUrl } from "../../service/phototelegram.service.js";
const router_avatar = express.Router();
router_avatar.get("/avatar/:userId", async (req, res) => {
    try {
        // Получаем file_id аватара из MongoDB
        const avatar = await GetPhotoUser(req.params.userId);
        if (!avatar) {
            return res.status(404).send("Avatar not found");
        }
        // Получаем временную ссылку Telegram
        const fileUrl = await GetAvatarUrl(avatar);
        if (!fileUrl) {
            return res.status(404).send("Avatar unavailable");
        }
        const response = await fetch(fileUrl);
        if (!response.ok || !response.body) {
            console.error("Telegram response:", response.status);
            return res.status(502).send("Failed to load avatar");
        }
        res.setHeader("Content-Type", response.headers.get("content-type") || "image/jpeg");
        res.setHeader("Cache-Control", "private, max-age=3600");
        // Передаём изображение потоком
        await pipeline(Readable.fromWeb(response.body), res);
    }
    catch (error) {
        console.error("Avatar error:", error);
        if (!res.headersSent) {
            return res.status(500).send("Avatar error");
        }
        res.destroy();
    }
});
export default router_avatar;
//# sourceMappingURL=avatar.route.js.map