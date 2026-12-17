import { body } from "express-validator";
export const loginValidator = [
    body("login")
        .exists({ checkFalsy: true })
        .withMessage("Введите логин")
        .bail()
        .isString()
        .withMessage("Логин должен быть строкой")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Введите логин")
        .isLength({ min: 3, max: 50 })
        .withMessage("Логин должен содержать от 3 до 50 символов"),
    body("password")
        .exists({ checkFalsy: true })
        .withMessage("Введите пароль")
        .bail()
        .isString()
        .withMessage("Пароль должен быть строкой")
        .bail()
        .isLength({ min: 8, max: 128 })
        .withMessage("Пароль должен содержать от 8 до 128 символов"),
];
//# sourceMappingURL=auth.validator.js.map