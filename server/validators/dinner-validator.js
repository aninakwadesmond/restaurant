const Joi = require('joi');

function validateDinner(body) {
  const schema = Joi.object({
    restaurantName: Joi.string().trim().min(3).required(),
    cusineType: Joi.string().trim().lowercase().required(),
    description: Joi.string().trim().min(10).lowercase().required(),
    price: Joi.string().trim().required(),
    tags: Joi.string().trim().min(2).required(),
    address: Joi.string().trim().min(3).required(),
    capacity: Joi.number().min(20).required(),
    chef: Joi.string().trim().min(3).required(),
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
