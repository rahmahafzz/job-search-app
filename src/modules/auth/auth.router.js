import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import * as authController from "./auth.controller.js";
import * as authSchema from "./auth.schema.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";

const router = Router();

// register
router.post(
  "/register",
  validation(authSchema.register),
  authController.register
);
//activate account
router.get(
  "/activate_account/:token",
  validation(authSchema.activateAccount),
  authController.activateAccount
);
//login
router.post("/login", validation(authSchema.login), authController.login);
//logout
router.post("/logout", isAuthenticated, authController.logOut);
// send forget code
router.patch(
  "/forget_code",
  validation(authSchema.forgetCode),
  authController.sendForgetCode
);

//reset password
router.patch(
  "/reset_password",
  validation(authSchema.resetPassword),
  authController.resetPassword
);

export default router;
