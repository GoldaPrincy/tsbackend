import Joi from "joi";

export const createAttendanceSchema = Joi.object({
  studentId: Joi.string()
    .length(24)
    .hex()
    .required()
    .messages({
      "string.length": "student must be a valid ObjectId",
      "string.hex": "student must be a valid ObjectId"
    }),
  date: Joi.date()
    .iso()
    .required()
    .messages({
      "date.base": "date must be a valid date",
      "date.format": "date must be in ISO format (YYYY-MM-DD)"
    }),
  status: Joi.string()
    .valid("present", "absent")
    .required()
    .messages({
      "any.only": "status must be either 'present' or 'absent'"
    }),
});
