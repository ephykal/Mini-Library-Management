import Joi from "joi";

export const addBookSchema = Joi.object({
  title: Joi.string().trim().max(50).required().messages({
    "string.empty": "Title is required",
  }),
  author: Joi.string().trim().max(50).required().messages({
    "string.empty": "Author is required",
  }),
  link: Joi.string().uri().trim().max(50).required().messages({
    "string.empty": "link is required",
  }),
  subtitle: Joi.string().trim().min(8).max(255),
  review: Joi.string().trim().min(8).max(600),
});
