import { Router } from "express";
const router = Router();
import * as jobSchema from "./job.schema.js";
import * as jobController from "./job.controller.js";
import { validation } from "../../middleware/validation.middleware.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isAuthorized } from "../../middleware/authorization.middleware.js";
import { fileUpload, filterObject } from "../../utils/multer.js";
//add job
router.post(
  "/add_job",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(jobSchema.addJob),
  jobController.addJob
);
//update job
router.patch(
  "/update_job/:jobId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(jobSchema.updateJob),
  jobController.updateJob
);
// delete job
router.delete(
  "/delete_job/:jobId",
  isAuthenticated,
  isAuthorized("Company_HR"),
  validation(jobSchema.deleteJob),
  jobController.deleteJob
);
// get all jobs with company info
router.get(
  "/all_jobs",
  isAuthenticated,
  isAuthorized("Company_HR", "User"),
  jobController.allJobs
);
// get all jobs for a specific company
router.get(
  "/jobs_for_company",
  isAuthenticated,
  isAuthorized("Company_HR", "User"),
  validation(jobSchema.JobsForCompany),
  jobController.JobsForCompany
);
// Get all Jobs that match  certain filters
router.get(
  "/filter",
  isAuthenticated,
  isAuthorized("Company_HR", "User"),
  validation(jobSchema.filterJobs),
  jobController.filterJobs
);
// apply to a job
router.post(
  "/apply/:jobId",
  isAuthenticated,
  isAuthorized("User"),
  fileUpload(filterObject.pdf).single("userResume"),
  validation(jobSchema.apply),
  jobController.apply
);
export default router;
