import { Schema, model, Types } from "mongoose";
import { v4 } from "uuid";

export interface IServer {
  _id: Types.ObjectId;
  id: string;
  name: string;
  host: string;
  apiPort: number;

  secretEncrypted: string;

  protocol: "vless";
  security: "reality";

  publicKey: string;
  shortId: string;
  serverName: string;

  inbounds: {
    tag: string;
    port: number;
    network: string;
  }[];

  status: "online" | "offline";
  createdAt: Date;
  updatedAt: Date;
}

const ServerSchema = new Schema<IServer>(
  {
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
  },
  {
    timestamps: true,
  },
);

export default model<IServer>("Server", ServerSchema);
