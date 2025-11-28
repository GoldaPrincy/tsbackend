import Joi from "joi";

export const createStudentSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  rollNo: Joi.string().min(1).max(20).required(),
  className: Joi.string().min(1).max(20).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(50).required(),
  


});
