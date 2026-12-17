import express from "express";
import router_auth from "./auth.router.js";
import router_access_reset from "./access.router.js";
const routersAuth = express.Router();
export default routersAuth.use("/auth", router_auth, router_access_reset);
//# sourceMappingURL=index.js.map