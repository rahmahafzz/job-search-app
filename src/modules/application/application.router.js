import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import { exportApplications } from "./application.controller.js";
import { exportApplicationsSchema} from "./application.schema.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";

const router = Router();

// Bonus Point: Export applications to Excel
router.get(
  "/export_applications",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(exportApplicationsSchema),
  exportApplications
);

export default router;
