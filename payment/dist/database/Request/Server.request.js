"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.create_server = void 0;
const ServersSchema_js_1 = __importDefault(require("../Schema/ServersSchema.js"));
const create_server = async (data) => {
    const existingServer = await ServersSchema_js_1.default.findOne({
        host: data.host,
        apiPort: data.apiPort,
    });
    if (existingServer) {
        return existingServer;
    }
    return ServersSchema_js_1.default.create(data);
};
exports.create_server = create_server;
//# sourceMappingURL=Server.request.js.map