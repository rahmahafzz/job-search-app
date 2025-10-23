import { User } from "../../../DB/models/user.model.js";
import bcryptjs from "bcryptjs";
import { asyncHandler } from "../../utils/asyncHandler.js";
// Update Account Controller************************************
export const updateAccount = asyncHandler(async (req, res, next) => {
  const loggedInUser = req.user;

  // Update the user's account data
  const { email, mobileNumber, recoveryEmail, DOB, lastName, firstName } =
    req.body;

  // Check if the updated email or mobileNumber conflicts with existing data
  const conflictingUser = await User.findOne({
    $or: [
      { email: email, _id: { $ne: loggedInUser._id } },
      { mobileNumber: mobileNumber, _id: { $ne: loggedInUser._id } },
    ],
  });

  if (conflictingUser) {
    return next(
      new Error("Updated email or mobileNumber conflicts with existing data"),
      { cause: 409 }
    );
  }

  const updatedUser = await User.findOneAndUpdate(
    { _id: loggedInUser._id },
    { $set: { email, mobileNumber, recoveryEmail, DOB, lastName, firstName } },
    { new: true } // Return the updated document
  );

  return res.json({ success: true, data: updatedUser });
});

// Delete Account Controller************************************
export const deleteAccount = asyncHandler(async (req, res, next) => {
  const loggedInUser = req.user;
  // Delete the user's account data
  await User.findOneAndDelete({ _id: loggedInUser._id });

  return res.json({ success: true, message: "Account deleted successfully" });
});

// Get User Account Data Controller******************************
export const getUserAccountData = asyncHandler(async (req, res, next) => {
  const loggedInUser = req.user;
  // Get the user's account data
  const userAccountData = await User.findOne({ _id: loggedInUser._id });

  return res.json({ success: true, data: userAccountData });
});

// Get Profile Data for Another User Controller****************************
export const getProfile = asyncHandler(
  async (req, res, next) => {
    const selectedFields = " -_id  firstName lastName email DOB mobileNumber";
    // Get the profile data for the specified user
    const userAccountData = await User.findOne({ _id: req.params.id },selectedFields);
    if(!userAccountData) return next(new Error("user not found!"));
    return res.json({ success: true, data: userAccountData });
  }
);

// Update Password Controller************************************
export const updatePassword = asyncHandler(async (req, res, next) => {
  const loggedInUser = req.user;

  // Update the user's password
  const { currentPassword, newPassword } = req.body;

  // Check if the old password matches the stored password
  const match = bcryptjs.compareSync(currentPassword, loggedInUser.password);
  if (!match) {
    return next(new Error("Incorrect old password"), { cause: 400 });
  }

  // Hash the new password and update the user's password
  const hashPassword = bcryptjs.hashSync(
    newPassword,
    parseInt(process.env.SALT_ROUND)
  );
  loggedInUser.password = hashPassword;
  loggedInUser.status = "offline";
  loggedInUser.tokenVersion += 1;
  await loggedInUser.save();

  return res.json({ success: true, message: "Password updated successfully" });
});

// Get Accounts Associated to a Specific Recovery Email Controller****************
export const getAccountsByRecoveryEmail = asyncHandler(
  async (req, res, next) => {
    const loggedInUser = req.user;

    // Get accounts associated with the specified recovery email
    const accounts = await User.find({
      recoveryEmail: loggedInUser.recoveryEmail,
    });

    return res.json({ success: true, data: accounts });
  }
);
