const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  bio: Joi.string().max(500).optional(),
  location: Joi.string().max(100).optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const skillSchema = Joi.object({
  skillName: Joi.string().min(2).max(100).required(),
  type: Joi.string().valid('teach', 'learn').required()
});

const connectionSchema = Joi.object({
  toUserId: Joi.number().integer().positive().required(),
  skillOffered: Joi.string().max(100).optional(),
  skillRequested: Joi.string().max(100).optional(),
  message: Joi.string().max(500).optional()
});

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        message: 'Données invalides',
        details: error.details[0].message
      });
    }
    next();
  };
};

module.exports = {
  registerSchema,
  loginSchema,
  skillSchema,
  connectionSchema,
  validate
};