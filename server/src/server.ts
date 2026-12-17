import express from "express";
import { connectDB } from "./database/index.js";
import routes_v1 from "./routes/route.js";
import { decrypt, encrypt } from "./service/encryption.service.js";
import { initialFirstServer } from "./servers/initial.js";
import { PrepareAcessKey } from "./service/prepareKey.service.js";

const app = express();

const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Family Connect API is running",
  });
});

app.use("/api", routes_v1);



export const startServer = async () => {
  await connectDB();
  // await initialFirstServer();
  return new Promise<void>((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`🚀 API running on http://localhost:${port}`);
      resolve();
    });

    server.on("error", reject);
  });
};

export default app;
