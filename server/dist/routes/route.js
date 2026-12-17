import express from "express";
import router_auth from "./auth/index.js";
import router_family from "./family/family.route.js";
import router_avatar from "./avatar/avatar.route.js";
import router_payment from "./payment/payment.route.js";
import router_keys from "./keys/keys.route.js";
const routes_v1 = express.Router();
export default routes_v1.use("/v1", router_auth, router_family, router_avatar, router_payment, router_keys);
//# sourceMappingURL=route.js.map