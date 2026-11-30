const Joi = require('joi');
function validateOrderRequest(body) {
  const schema = Joi.object({
    user: Joi.string().trim().hex().required(),
    products: Joi.string().trim().hex().required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: false,
    convert: true,
  });
}

module.exports = { validateOrderRequest };
