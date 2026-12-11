const Joi = require('joi');
function validateOrderRequest(body) {
  const schema = Joi.object({
    user: Joi.string().trim().hex().required(),
    products: Joi.string().trim().hex().required(),
    ordersDetails: Joi.object({
      productId: Joi.string().trim().hex().required(),
      restaurantName: Joi.string().trim().min(2).required(),
      bookingCode: Joi.string()
        .required()
        .trim()
        .pattern(/^GHA-\d{6}/)
        .messages({
          'any.requirued': 'Booking code required',
          'string.pattern.base': 'Code should be in this pattern GHA-112233',
        })
        .required(),
      slots: Joi.array().required(),
      guest: Joi.number().required(),
      date: Joi.string(),
    }),
  });

  return schema.validate(body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: false,
    convert: true,
  });
}

module.exports = { validateOrderRequest };
