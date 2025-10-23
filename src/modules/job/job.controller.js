import { Application } from "../../../DB/models/application.model.js";
import { Company } from "../../../DB/models/company.model.js";
import { Job } from "../../../DB/models/jop.model.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import cloudinary from "../../utils/cloud.js";
//add job controller *****************************
export const addJob = asyncHandler(async (req, res, next) => {
  const company = await Company.findById(req.body.company);
  if (!company) return next(new Error("company not found!"));
  // Check if the logged-in user is the owner of the company
  if (req.user._id.toString() !== company.companyHR.toHexString()) {
    return next(new Error("You are not the owner"), { cause: 403 });
  }
  const job = await Job.create({ ...req.body, addedBy: req.user._id });
  return res.status(201).json({
    success: true,
    message: "job added successfully!",
    resaults: job,
  });
});
//update job controller *****************************
export const updateJob = asyncHandler(async (req, res, next) => {
  //check job
  const job = await Job.findById(req.params.jobId);
  if (!job) return next(new Error("job not found!", { cause: 404 }));
  //check owner
  if (job.addedBy.toString() != req.user._id.toString())
    return next(new Error("You are not authorized to modify this job!"));
  //update job
  const updatedJob = await Job.findByIdAndUpdate(
    job._id,
    { ...req.body },
    { new: true }
  );
  return res.status(201).json({
    success: true,
    message: "job updated successfully!",
    resaults: updatedJob,
  });
});
//delete job controller *****************************
export const deleteJob = asyncHandler(async (req, res, next) => {
  //check job
  const job = await Job.findById(req.params.jobId);
  if (!job) return next(new Error("job not found!", { cause: 404 }));
  //check owoner
  if (job.addedBy.toString() != req.user._id.toString())
    return next(new Error("You are not authorized to delete this job!"));
  //delete job
  await Job.findByIdAndDelete(job._id);
  return res.json({
    success: true,
    message: "job deleted successfully!",
  });
});
//get all jobs with company info controller **************************
export const allJobs = asyncHandler(async (req, res, next) => {
  const jobs = await Job.find().populate("company");
  return res.json({
    success: true,
    resaults: { jobs },
  });
});
//get all jobs with for a spesific company controller *********************
export const JobsForCompany = asyncHandler(async (req, res, next) => {
  //check company
  const company = await Company.findOne({ companyName: req.query.companyName });
  if (!company) return next(new Error("company not found!"));
  //get all jobs for the company
  const jobs = await Job.find({ company: company._id });
  return res.json({
    success: true,
    resaults: { jobs },
  });
});
//Get all Jobs that match the following filters  *****************************
export const filterJobs = asyncHandler(async (req, res, next) => {
  const {
    jobLocation,
    workingTime,
    seniorityLevel,
    technicalSkills,
    softSkills,
  } = req.query;
  // Build the query dynamically based on provided filters
  const query = {};
  if (jobLocation) query.jobLocation = jobLocation;
  if (workingTime) query.workingTime = workingTime;
  if (seniorityLevel) query.seniorityLevel = seniorityLevel;
  if (technicalSkills)
    query.technicalSkills = { $in: technicalSkills.split(",") };
  if (softSkills) query.softSkills = { $in: softSkills.split(",") };
  // get jobs
  const jobs = await Job.find(query);
  return res.json({
    success: true,
    results: jobs,
  });
});
//apply controller****************************

export const apply = asyncHandler(async (req, res, next) => {
  //check job
  const job = await Job.findById(req.params.jobId);
  if (!job) return next(new Error("job not found!"));
  //check file
  if (!req.file) return next(new Error(" resume is required!"));
  //uplaod file on cloudinary
  const { public_id, secure_url } = await cloudinary.uploader.upload(
    req.file.path,
    { folder: `${process.env.FOLDER_CLOUD_NAME}/resumes/${req.params.jobId}` }
  );
  //create application document
  const application = await Application.create({
    jobId: req.params.jobId,
    userId: req.user._id,
    userResume: { id: public_id, url: secure_url },
    ...req.body,
  });
  return res.status(201).json({ success: true, resaults: application });
});
