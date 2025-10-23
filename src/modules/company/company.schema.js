import joi from "joi";
import { isValidObjectId } from "../../middleware/validation.middleware.js";

// Add Company Schema
export const addCompany = joi.object({
  companyName: joi.string().required(),
  description: joi.string().required(),
  industry: joi.string().required(),
  address: joi.string().required(),
  numberOfEmployees: joi.string().required(),
  companyEmail: joi.string().email().required(),
}).required();

// Update Company Data Schema
export const updateCompany = joi.object({
  companyName: joi.string(),
  description: joi.string(),
  industry: joi.string(),
  address: joi.string(),
  numberOfEmployees: joi.string(),
  companyId: joi.string().custom(isValidObjectId).required(),
});

// Delete Company Data Schema
export const deleteCompany = joi.object({
  companyId: joi.string().custom(isValidObjectId).required(),
});

// Get Company Data Schema
export const getCompany = joi.object({
  companyId: joi.string().custom(isValidObjectId).required(),
});

// Search for a Company by Name Schema
export const searchCompany = joi.object({
  companyName: joi.string().required(),
});

// get applications for a specific job Schema
export const getApplications = joi.object({
  jobId: joi.string().custom(isValidObjectId).required(),
});


