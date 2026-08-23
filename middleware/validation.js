import { body } from "express-validator";

const validateUser = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
  body("password").custom((password) => {
    if (password.trim().length === 0)
      throw new Error("Password cannot be empty or contain only empty spaces");

    return true;
  }),
];

export { validateUser };
