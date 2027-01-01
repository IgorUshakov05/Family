import express from "express";
import { connectDB } from "./database/index.js";
import routes_v1 from "./routes/route.js";
import { initialFirstServer } from "./servers/initial.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT) || 3000;
// Путь к HTML-документам
const distPath = path.resolve(__dirname, "./public");
app.use(express.json());
// Проверка работоспособности API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Family Connect API is running",
    });
});
// Пользовательское соглашение
app.get("/terms", (req, res) => {
    res.sendFile(path.join(distPath, "terms.html"));
});
// Политика конфиденциальности
app.get("/privacy", (req, res) => {
    res.sendFile(path.join(distPath, "privacy.html"));
});
// API v1
app.use("/api", routes_v1);
// Статические файлы
app.use(express.static(distPath));
export const startServer = async () => {
    await connectDB();
    await initialFirstServer();
    return new Promise((resolve, reject) => {
        const server = app.listen(port, () => {
            console.log(`🚀 API running on http://localhost:${port}`);
            console.log(`📄 Terms: http://localhost:${port}/terms`);
            console.log(`🔒 Privacy: http://localhost:${port}/privacy`);
            resolve();
        });
        server.on("error", reject);
    });
};
export default app;
//# sourceMappingURL=server.js.map