import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import * as companyController from "./company.controller.js";
import * as companySchema from "./company.schema.js";
import {isAuthenticated} from "../../middleware/authentication.middleware.js";
import {isAuthorized} from "../../middleware/authorization.middleware.js";

const router = Router();

// Add Company
router.post(
  "/add_company",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(companySchema.addCompany),
  companyController.addCompany
);

// Update Company Data
router.patch(
  "/update_company/:companyId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(companySchema.updateCompany),
  companyController.updateCompany
);

// Delete Company Data
router.delete(
  "/delete_company/:companyId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(companySchema.deleteCompany),
  companyController.deleteCompany
);

// Get Company Data
router.get(
  "/get_company/:companyId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(companySchema.getCompany),
  companyController.getCompany
);

// Search for a Company by Name
router.get(
  "/search_company",
  isAuthenticated,
  isAuthorized("Company_HR", "User"),
  validation(companySchema.searchCompany),
  companyController.searchCompany
);

// Get All Applications for Specific Jobs
router.get(
  "/all_applications/:jobId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(companySchema.getApplications),
  companyController.getApplications
);

export default router;
