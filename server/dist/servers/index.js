import axios from "axios";
class Server {
    host;
    port;
    SECRET_KEYS;
    constructor(host, port, SECRET_KEYS) {
        this.host = host;
        this.port = port;
        this.SECRET_KEYS = SECRET_KEYS;
    }
    get api() {
        return axios.create({
            baseURL: `http://${this.host}:${this.port}`,
            headers: {
                Authorization: `Bearer ${this.SECRET_KEYS}`,
                "Content-Type": "application/json",
            },
            timeout: 10000,
        });
    }
    async getInfo() {
        const { data } = await this.api.get("/info");
        return data;
    }
    async checkHealf() {
        try {
            const { data } = await this.api.get("/health");
            return data.status === "ok" ? "online" : "offline";
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data) {
                    console.log(error);
                    return "offline";
                }
            }
            return "offline";
        }
    }
    async createUser(email) {
        try {
            const { data } = await this.api.post("/users", {
                email,
                inboundTag: "VLESS_REALITY_443"
            });
            return data;
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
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
    async deleteUser(email) {
        try {
            const { data } = await this.api.delete(`/users/${encodeURIComponent(email)}`);
            return data;
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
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
//# sourceMappingURL=index.js.map