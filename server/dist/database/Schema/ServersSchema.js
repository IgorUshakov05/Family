import { Schema, model } from "mongoose";
import { v4 } from "uuid";
const ServerSchema = new Schema({
    id: {
        type: String,
        required: true,
        default: v4(),
    },
    name: { type: String, required: true },
    host: { type: String, required: true },
    apiPort: { type: Number, required: true },
    secretEncrypted: { type: String, required: true },
    protocol: {
        type: String,
        enum: ["vless"],
        required: true,
    },
    security: {
        type: String,
        enum: ["reality"],
        required: true,
    },
    publicKey: { type: String, required: true },
    shortId: { type: String, required: true },
    serverName: { type: String, required: true },
    inbounds: [
        {
            tag: { type: String, required: true },
            port: { type: Number, required: true },
            network: { type: String, required: true },
        },
    ],
    status: {
        type: String,
        enum: ["online", "offline"],
        default: "offline",
    },
}, {
    timestamps: true,
});
export default model("Server", ServerSchema);
//# sourceMappingURL=ServersSchema.js.map