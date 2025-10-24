const Joi = require("joi");

const postContactSchema = Joi.object({
  name: Joi.string().min(3).required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name cannot be empty",
    "any.required": "missing required name field",
  }),
  phone: Joi.string()
    .required()
    .pattern(/^\(\d{3}\) \d{3}-\d{4}$/)
    .messages({
      "string.base": "Phone must be a string",
      "string.empty": "Phone cannot be empty",
      "any.required": "missing required phone field",
    }),
  favorite: Joi.bool(),
});

const putContactSchema = Joi.object({
  name: Joi.string().min(3).messages({
    "string.base": "Name must be a string",
    "string.empty": "Name cannot be empty",
  }),
  phone: Joi.string()
    .pattern(/^\(\d{3}\) \d{3}-\d{4}$/)
    .messages({
      "string.base": "Phone must be a string",
      "string.empty": "Phone cannot be empty",
    }),
});

const patchContactSchema = Joi.object({
  favorite: Joi.bool().required(),
});

module.exports = {
  postContactSchema,
  putContactSchema,
  patchContactSchema,
};
