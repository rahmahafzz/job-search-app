import joi from "joi";
//register
export const register = joi
  .object({
    firstName: joi.string().min(3).max(20).required(),
    lastName: joi.string().min(3).max(20).required(),
    email: joi.string().email().required(),
    recoveryEmail: joi.string().email().required(),
    password: joi
      .string()
      .min(8)
      .max(30)
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
      )
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.",
      }),
    confirmPassword: joi.string().required().valid(joi.ref("password")),
    DOB: joi.date().iso(),
    mobileNumber: joi.string().required(),
    role: joi.string().valid("User", "Company_HR").default("User"),
  })
  .required();
//activateAccount
export const activateAccount = joi
  .object({
    token: joi.string().required(),
  })
  .required();

//login
export const login = joi
  .object({
    identifier: joi.string().email().required(),
    password: joi.string().required(),
  })
  .required();
// forget code

export const forgetCode = joi
  .object({
    email: joi.string().email().required(),
  })
  .required();
// reset password

export const resetPassword = joi
  .object({
    email: joi.string().email().required(),
    code: joi.string().length(5).required(),
    password: joi
      .string()
      .min(8)
      .max(30)
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
      )
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.",
      }),
    confirmpass: joi.string().valid(joi.ref("password")).required(),
  })
  .required();
