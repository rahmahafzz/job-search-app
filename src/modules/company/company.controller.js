import { Company } from "../../../DB/models/company.model.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { Application } from "../../../DB/models/application.model.js";
import { Job } from "../../../DB/models/jop.model.js";

// Add Company
export const addCompany = asyncHandler(async (req, res, next) => {
  const {
    companyName,
    description,
    industry,
    address,
    numberOfEmployees,
    companyEmail,
  } = req.body;

  // Check if the companyEmail already exists
  const existingCompany = await Company.findOne({ companyEmail });
  if (existingCompany) {
    return next(new Error("Company with this email already exists"), {
      cause: 409,
    });
  }

  const company = await Company.create({
    companyName,
    description,
    industry,
    address,
    numberOfEmployees,
    companyEmail,
    companyHR: req.user._id, // Assuming req.user contains the logged-in user information
  });

  return res.json({ success: true, data: company });
});

// Update Company Data
export const updateCompany = asyncHandler(async (req, res, next) => {
  const companyId = req.params.companyId;
  const { companyName, description, industry, address, numberOfEmployees } =
    req.body;
    //check company
  const company = await Company.findById(companyId);
  if (!company) return next(new Error("company not found!"));
  // Check if the logged-in user is the owner of the company
  if (req.user._id.toString() !== company.companyHR.toHexString()) {
    return next(new Error("You are not the owner"), { cause: 403 });
  }
  const updatedCompany = await Company.findByIdAndUpdate(
    companyId,
    {
      companyName,
      description,
      industry,
      address,
      numberOfEmployees,
    },
    { new: true }
  );

  return res.json({ success: true, data: updatedCompany });
});

// Delete Company Data
export const deleteCompany = asyncHandler(async (req, res, next) => {
  const companyId = req.params.companyId;
  //check company
  const company = await Company.findById(companyId);
  if (!company) return next(new Error("company not found!"));
  // Check if the logged-in user is the owner of the company
  if (req.user._id.toString() !== company.companyHR.toHexString()) 
    return next(new Error("You are not the owner"), { cause: 403 });
   await Company.findByIdAndDelete(companyId);
  return res.json({ success: true, message: "Company deleted successfully" });
});

// Get Company Data
export const getCompany = asyncHandler(async (req, res, next) => {
  const companyId = req.params.companyId;
  const companyData = await Company.findById(companyId).populate("jobs");
  if (!companyData) return next(new Error("Company not found"), { cause: 404 });
  return res.json({ success: true, data: { company: companyData } });
});

// Search for a Company by Name
export const searchCompany = asyncHandler(async (req, res, next) => {
  const { companyName } = req.query;

  const searchResults = await Company.find({
    companyName: { $regex: new RegExp(companyName, "i") },
  });

  return res.json({ success: true, data: searchResults });
});

// Get All Applications for Specific Jobs
export const getApplications = asyncHandler(async (req, res, next) => {
  //check job
  const job = await Job.findById(req.params.jobId);
  if (!job) return next(new Error("job not found!"));
  //check authority
  if (job.addedBy.toString() != req.user._id.toString());
  next(new Error("you are  not authorized to do do that!"));
  //get applications for the specific job
  const applications = await Application.find({ jobId: job._id }).populate(
    "userId"
  );

  return res.json({ success: true, data: applications });
});
