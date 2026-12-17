export interface AddUserSuccessResponse {
    success: true;
    user: {
        email: string;
        uuid: string;
        inboundTag: string;
    };
    message: string;
}
export interface ServerInfo {
    success: boolean;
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
}
export interface AddUserErrorResponse {
    success: false;
    error: string;
    message: string;
}
export type AddUserResponse = AddUserSuccessResponse | AddUserErrorResponse;
export interface DeleteUserResponse {
    success: boolean;
    message?: string;
    error?: string;
}
//# sourceMappingURL=Server.d.ts.map