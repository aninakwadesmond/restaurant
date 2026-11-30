const Joi = require('joi');

function validateDinner(body) {
  const schema = Joi.object({
    image: Joi.string().trim().required(),
    heading: Joi.string().trim().min(2).max(60).required(),
    title: Joi.string().trim().min(2).max(60).required(),
    location: Joi.string().trim().min(2).max(60).required(),
    slots: Joi.array().required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    stripUnknown: true,
    convert: true,
  });
}

module.exports = { validateDinner };
