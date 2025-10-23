import Joi from "joi";
import { isValidObjectId } from "mongoose";

// add job schema
export const addJob = Joi.object({
  jobTitle: Joi.string().required(),
  jobLocation: Joi.string().valid("onsite", "remotely", "hybrid").required(),
  workingTime: Joi.string().valid("part-time", "full-time").required(),
  seniorityLevel: Joi.string()
    .valid("Junior", "Mid-Level", "Senior", "Team-Lead", "CTO")
    .required(),
  jobDescription: Joi.string().required(),
  technicalSkills: Joi.array().items(Joi.string()), // Optional, assuming it's an array of strings
  softSkills: Joi.array().items(Joi.string()), // Optional, assuming it's an array of strings
  company: Joi.string().custom(isValidObjectId).required(),
}).required();
//update job schema
export const updateJob = Joi.object({
  jobTitle: Joi.string(),
  jobLocation: Joi.string().valid("onsite", "remotely", "hybrid"),
  workingTime: Joi.string().valid("part-time", "full-time"),
  seniorityLevel: Joi.string().valid(
    "Junior",
    "Mid-Level",
    "Senior",
    "Team-Lead",
    "CTO"
  ),
  jobDescription: Joi.string(),
  technicalSkills: Joi.array().items(Joi.string()), // Optional, assuming it's an array of strings
  softSkills: Joi.array().items(Joi.string()), // Optional, assuming it's an array of strings
  jobId: Joi.string().custom(isValidObjectId).required(),
}).required();
//delete job schema
export const deleteJob = Joi.object({
  jobId: Joi.string().custom(isValidObjectId).required(),
}).required();
//all jobs for a specific company schema
export const JobsForCompany = Joi.object({
  companyName: Joi.string().required(),
}).required();
//Get all Jobs that match the following filters
export const filterJobs = Joi.object({
  jobLocation: Joi.string().valid("onsite", "remotely", "hybrid"),
  workingTime: Joi.string().valid("part-time", "full-time"),
  seniorityLevel: Joi.string().valid(
    "Junior",
    "Mid-Level",
    "Senior",
    "Team-Lead",
    "CTO"
  ),
  technicalSkills: Joi.alternatives().try(
    Joi.array().items(Joi.string()), // Array of strings
    Joi.string()
  ), // Optional, assuming it's an array of strings
  softSkills: Joi.alternatives().try(
    Joi.array().items(Joi.string()), // Array of strings
    Joi.string()
  ), // Single string
})
  .or(
    "jobLocation",
    "workingTime",
    "seniorityLevel",
    "technicalSkills",
    "softSkills"
  )
  .required();
  
//apply 
export const apply = Joi.object({
  jobId: Joi.string().custom(isValidObjectId).required(), 
  userTechSkills: Joi.array().items(Joi.string()).required(),
  userSoftSkills: Joi.array().items(Joi.string()).required(),
});