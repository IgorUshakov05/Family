import { validationResult } from "express-validator";
export const validate = (req, res, next) => {
    const errors = validationResult(req);
    console.log(req.body);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Ошибка валидации",
            errors: errors.array().map((error) => ({
                field: error.type === "field" ? error.path : "unknown",
                message: error.msg,
            })),
        });
    }
    next();
};
//# sourceMappingURL=validate.middleware.js.map