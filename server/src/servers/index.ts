import axios from "axios";
import {
  AddUserErrorResponse,
  AddUserResponse,
  DeleteUserResponse,
  ServerInfo,
} from "../types/Server.js";

class Server {
  host: string;
  port: number;
  SECRET_KEYS: string;

  constructor(host: string, port: number, SECRET_KEYS: string) {
    this.host = host;
    this.port = port;
    this.SECRET_KEYS = SECRET_KEYS;
  }

  private get api() {
    return axios.create({
      baseURL: `http://${this.host}:${this.port}`,
      headers: {
        Authorization: `Bearer ${this.SECRET_KEYS}`,
        "Content-Type": "application/json",
      },
      timeout: 10000,
    });
  }
  async getInfo(): Promise<ServerInfo> {
    const { data } = await this.api.get<ServerInfo>("/info");
    return data;
  }
  async checkHealf(): Promise<"online" | "offline"> {
    try {
      const { data } = await this.api.get("/health");

      return data.status === "ok" ? "online" : "offline";
    } catch (error) {
      if (axios.isAxiosError<AddUserErrorResponse>(error)) {
        if (error.response?.data) {
          console.log(error);
          return "offline";
        }
      }

      return "offline";
    }
  }

  async createUser(email: string): Promise<AddUserResponse> {
    try {
      const { data } = await this.api.post<AddUserResponse>("/users", {
        email,
        inboundTag: "VLESS_REALITY_443"
      });

      return data;
    } catch (error) {
      if (axios.isAxiosError<AddUserErrorResponse>(error)) {
        if (error.response?.data) {
          return error.response.data;
        }
      }

      return {
        success: false,
        error: "REQUEST_FAILED",
        message: "Failed to connect to VPN server",
      };
    }
  }

  async deleteUser(email: string): Promise<DeleteUserResponse> {
    try {
      const { data } = await this.api.delete<DeleteUserResponse>(
        `/users/${encodeURIComponent(email)}`,
      );

      return data;
    } catch (error) {
      if (axios.isAxiosError<DeleteUserResponse>(error)) {
        if (error.response?.data) {
          return error.response.data;
        }
      }

      return {
        success: false,
        error: "REQUEST_FAILED",
        message: "Failed to connect to VPN server",
      };
    }
  }
}

export default Server;
