import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import * as userController from "./user.controller.js";
import * as userSchema from "./user.schema.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";

const router = Router();


// Update Account
router.patch(
  "/update_account",
  isAuthenticated,
  validation(userSchema.updateAccount),
  userController.updateAccount
);

// Delete Account
router.delete(
  "/delete_account",
  isAuthenticated,
  userController.deleteAccount
);

// Get User Account Data
router.get(
  "/get_user_account",
  isAuthenticated,
  userController.getUserAccountData
);

// Get Profile Data for Another User
router.get(
  "/get_profile/:id",
  isAuthenticated,
  validation(userSchema.getProfile),
  userController.getProfile
);

// Update Password
router.patch(
  "/update_password",
  isAuthenticated,
  validation(userSchema.updatePassword),
  userController.updatePassword
);


// Get All Accounts Associated to a Specific Recovery Email
router.get(
  "/get_accounts_by_recovery_email",isAuthenticated,
  userController.getAccountsByRecoveryEmail
);

export default router;
