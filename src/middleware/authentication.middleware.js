import { User } from "../../DB/models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = asyncHandler(async (req, res, next) => {
  let auth = req.headers["auth"];
  if (!auth || !auth.startsWith(process.env.BEARER_KEY))
    return next(new Error("valid auth is required !"));
  auth = auth.split(process.env.BEARER_KEY)[1];
  const decoded = jwt.verify(auth, process.env.TOKEN_SECRET);
  if (!decoded?.id) return next(new Error("invalid auth!"));
  const user = await User.findById( decoded.id );
   if (!user) return next(new Error("user not found!"));
   if(user.tokenVersion!=decoded.version)return next(new Error("expired auth"));
  if(user.status =="offline")return next(new Error("you must login first!"))
  req.user = user;
  return next();
});
