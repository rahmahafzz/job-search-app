import Joi from "joi";
import { isValidObjectId } from "mongoose";

//
export const exportApplicationsSchema = Joi.object({
  companyId: Joi.string().custom(isValidObjectId).required(),
  date: Joi.date().iso().required(),
}).required();
