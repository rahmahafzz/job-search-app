import { User } from "../../../DB/models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../utils/sendEmail.js";
import { signUpTemp } from "../../utils/htmlTemplates.js";
import { resetPassTemp } from "../../utils/htmlTemplates.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import randomstring from "randomstring";

//register**************
export const register = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Check if the email already exist
  const userWithEmail = await User.findOne({ email });

  if (userWithEmail) {
    // If user already exists, return a 409 conflict err
    return next(new Error("Email already exists"), {
      cause: 409,
    });
  }

  // Hash the pass
  const hashPassword = bcryptjs.hashSync(
    password,
    parseInt(process.env.SALT_ROUND)
  );

  // Create a JWT token
  const token = jwt.sign(email, process.env.TOKEN_SECRET);

  // Create a new user with hashed pass
  await User.create({ ...req.body, password: hashPassword });

  // Generate the conf link
  const confirmationLink = `http://localhost:3000/auth/activate_account/${token}`;

  // Send an email with the activation link
  const sentMessage = await sendEmail({
    to: email,
    subject: "Activate Account",
    html: signUpTemp(confirmationLink),
  });

  // Check if the email was successfully sent
  if (!sentMessage) {
    // If something went wrong with sending the email, return an err
    return next(new Error("Something went wrong with sending the email"));
  }

  // If everything is successful, respond with a success msg
  return res.status(201).json({ success: true, message: "Check your email!" });
});

// Activate Account*************
export const activateAccount = asyncHandler(async (req, res, next) => {
  // Extract token from request params
  const { token } = req.params;

  // Verify the token to get the email
  const email = jwt.verify(token, process.env.TOKEN_SECRET);

  // Find the user by email and update isConfirmed to true
  const user = await User.findOneAndUpdate({ email }, { isConfirmed: true });

  // Check if the user is not found
  if (!user) {
    return next(new Error("User not found"), { cause: 404 });
  }

  // Respond with a success message
  return res.json({ success: true, message: "You can login now" });
});

// Login Controller*******************
export const login = asyncHandler(async (req, res, next) => {
  // Extract email or mobileNumber and password from request body
  const { identifier, password } = req.body;

  // Find the user by email or mobileNumber
  const user = await User.findOne({
    $or: [{ email: identifier }, { mobileNumber: identifier }],
  });

  // Check if the user is not found
  if (!user) {
    return next(new Error("User not found"), { cause: 404 });
  }

  // Check if the user's account is not yet activated
  if (!user.isConfirmed) {
    return next(new Error("You must activate your account first"));
  }

  // Compare the provided password with the hashed password in the database
  const match = bcryptjs.compareSync(password, user.password);

  // If passwords do not match, return an err
  if (!match) {
    return next(new Error("Incorrect password"));
  }

  // Update user status to "online"
  user.status = "online";
  await user.save();
  const auth = jwt.sign(
    { id: user._id, version: user.tokenVersion },
    process.env.TOKEN_SECRET
  );

  return res.status(201).json({ success: true, resaults: { auth } });
});
//logOut controller*******************
export const logOut = async (req, res, next) => {
  const user = req.user;
  user.status="offline";
  user.tokenVersion += 1;
  await user.save();
  return res
    .status(200)
    .json({ success: true, message: "logedout !!!!!!!! sad face " });
};

// Forget Code Controller****************
export const sendForgetCode = asyncHandler(async (req, res, next) => {
  // Find the user by email
  const user = await User.findOne({ email: req.body.email });

  // Check if the user is not found
  if (!user) {
    return next(new Error("User not found"));
  }

  // Check if the user's account is not yet activated
  if (!user.isConfirmed) {
    return next(new Error("You must activate your account first!"));
  }

  // Generate a random numeric code of length 5
  const code = randomstring.generate({
    length: 5,
    charset: "numeric",
  });

  // Save the generated code to the user's forgetCode field
  user.forgetCode = code;
  await user.save();
  // Send an email with the forget code
  const messageSent = sendEmail({
    to: user.email,
    subject: "Forget Password Code",
    html: resetPassTemp(code),
  });

  // Check if the email was sent successfully
  if (!messageSent) {
    return next(new Error("Email sending failed"));
  }

  // Respond with a success message
  return res.send("You can reset the password now. Check your email.");
});

// Reset Password********************
export const resetPassword = asyncHandler(async (req, res, next) => {
  // Find the user by email
  const user = await User.findOne({ email: req.body.email });

  // Check if the user is not found
  if (!user) {
    return next(new Error("Email doesn't exist"), { cause: 404 });
  }

  // Check if the provided forget code matches the user's stored code
  if (user.forgetCode !== req.body.code) {
    return next(new Error("Invalid code!"));
  }

  // Hash the new password and update the user's password
  user.password = bcryptjs.hashSync(
    req.body.password,
    parseInt(process.env.SALT_ROUND)
  );
  user.status= "offline";
  user.tokenVersion += 1;
  await user.save();

  // Unset the forget code in the user document
  await User.findOneAndUpdate(
    { email: req.body.email },
    { $unset: { forgetCode: 1 } }
  );

  // Respond with a success message
  return res.json({ success: true, message: "You can login now" });
});

