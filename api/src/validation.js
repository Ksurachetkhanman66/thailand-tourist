import Joi from "joi";

export const placeSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).required(),
  province: Joi.string().trim().min(2).max(100).required(),
  region: Joi.string().valid("North","Northeast","Central","West","East","South").required(),
  type: Joi.string().trim().min(2).max(80).required(),
  description: Joi.string().allow("").max(2000).default(""),
  imageUrl: Joi.string().uri().allow("").default(""),
  rating: Joi.number().min(0).max(5).default(4.5),
  lat: Joi.number().min(-90).max(90).allow(null),
  lng: Joi.number().min(-180).max(180).allow(null),
});
