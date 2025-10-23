import ExcelJS from "exceljs";
import { Application } from "../../../DB/models/application.model.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { Company } from "../../../DB/models/company.model.js";
import { Job } from "../../../DB/models/jop.model.js";

export const exportApplications = asyncHandler(async (req, res, next) => {
  const { companyId, date } = req.query;

  try {
    // Check if the company exists
    const company = await Company.findOne({ _id: companyId });
    if (!company) return next(new Error("Company not found"));
    // Check if the logged-in user is the owner of the company
    if (req.user._id.toString() !== company.companyHR.toHexString()) {
      return next(new Error("You are not the owner"), { cause: 403 });
    }
    // Find all jobs associated with the company
    const jobs = await Job.find({ company: company._id });

    // Collect applications for each job on the specified date
    const applications = [];

    for (const job of jobs) {
      const jobApplications = await Application.find({
        jobId: job._id,
        createdAt: {
          $gte: new Date(`${date}T00:00:00.000Z`),
          $lt: new Date(`${date}T23:59:59.999Z`),
        },
      }).populate("userId", "firstName lastName email");

      applications.push(...jobApplications);
    }

    // Create Excel workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Applications");

    // Define worksheet columns
    worksheet.columns = [
      { header: "Applicant Name", key: "applicantName", width: 20 },
      { header: "Email", key: "email", width: 30 },
      { header: "Resume Link", key: "resumeLink", width: 50 },
      // Add more columns as needed
    ];

    // Populate worksheet with application data
    applications.forEach((application) => {
      worksheet.addRow({
        applicantName: `${application.userId.firstName} ${application.userId.lastName}`,
        email: application.userId.email,
        resumeLink: application.userResume.url,
      });
    });

    // Set response headers for Excel file download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Applications_${companyId}_${date}.xlsx`
    );

    // Write the Excel file to the response stream
    await workbook.xlsx.write(res);

    // End the response
    res.end();
  } catch (error) {
    // Handle errs
    console.error(error);
    return next(new Error("Error exporting applications"));
  }
});
