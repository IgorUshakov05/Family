"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentDay = void 0;
exports.getPayWithFamily = getPayWithFamily;
const PaymentMethodSchema_js_1 = require("../Schema/PaymentMethodSchema.js");
var PaymentDay;
(function (PaymentDay) {
    PaymentDay[PaymentDay["YESTERDAY"] = -1] = "YESTERDAY";
    PaymentDay[PaymentDay["TODAY"] = 0] = "TODAY";
    PaymentDay[PaymentDay["TOMORROW"] = 1] = "TOMORROW";
    PaymentDay[PaymentDay["AFTER_TOMORROW"] = 2] = "AFTER_TOMORROW";
})(PaymentDay || (exports.PaymentDay = PaymentDay = {}));
async function getPayWithFamily(daysOffset) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysOffset);
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);
    return PaymentMethodSchema_js_1.PaymentMethod.aggregate([
        {
            $match: {
                next_payment_date: {
                    $gte: startOfDay,
                    $lte: endOfDay,
                },
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "user",
                foreignField: "_id",
                as: "user",
            },
        },
        { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: "families",
                localField: "user._id",
                foreignField: "users_id",
                as: "family",
            },
        },
        { $unwind: { path: "$family", preserveNullAndEmptyArrays: true } },
        {
            $addFields: {
                familySize: {
                    $cond: [
                        { $isArray: "$family.users_id" },
                        { $size: "$family.users_id" },
                        1,
                    ],
                },
            },
        },
        {
            $project: {
                user: 1,
                family: 1,
                familySize: 1,
                next_payment_date: 1,
                payment_method_id: 1,
                saved: 1,
                type: 1,
                account_number: 1,
            },
        },
    ]);
}
//# sourceMappingURL=PaymentMethod.request.js.map