import joi from "joi";
import { isValidObjectId } from "../../middleware/validation.middleware.js";


// Update Account Schema
export const updateAccount = joi
  .object({
    email: joi.string().email(),
    mobileNumber: joi.string(),
    recoveryEmail: joi.string().email(),
    DOB: joi.date().iso(),
    firstName: joi.string().min(3).max(20),
    lastName: joi.string().min(3).max(20),
  })
  .required();



// Get Profile Data for Another User Schema
export const getProfile = joi.object({id:joi.string().custom(isValidObjectId).required()}).required();

// Update Password Schema
export const updatePassword = joi
  .object({
    currentPassword: joi.string().required(),
    newPassword: joi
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
    confirmNewPassword: joi.string().valid(joi.ref("newPassword")).required(),
  })
  .required();

// Forget Password Schema
export const forgetPassword = joi
  .object({
    userId: joi.string().custom(isValidObjectId).required(),
  })
  .required();


