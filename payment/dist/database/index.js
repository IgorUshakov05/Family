"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const conf_1 = __importDefault(require("../conf/conf"));
const connectDB = async () => {
    try {
        let connectionString = conf_1.default.MODE === "DEV" ? conf_1.default.DATABASE_URI_DEV : conf_1.default.DATABASE_URI_PROD;
        await mongoose_1.default.connect(connectionString);
    }
    catch (err) {
        throw Error("Ошибка при подключении к бд");
    }
};
exports.connectDB = connectDB;
//# sourceMappingURL=index.js.map