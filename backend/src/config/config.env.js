import dotenv from "dotenv";
import Joi from "joi";

dotenv.config();

const envSchema = Joi.object({
  MONGO_URL: Joi.string().uri().required(),
  PORT: Joi.number().required(),
  API_URL: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  CLIENT_URL: Joi.string().uri().required(),
  CLOUD_NAME: Joi.string().required(),
  API_KEY: Joi.string().required(),
  API_SECRET: Joi.string().required(),
  // NODE_ENV: Joi.string()
  //   .valid("development" | "production")
  //   .default("development"),
}).unknown();

const { error, value: envVars } = envSchema.validate(process.env);
if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const config = {
  MONGO_URL: envVars.MONGO_URL,
  PORT: envVars.PORT,
  API_URL: envVars.API_URL,
  JWT_SECRET: envVars.JWT_SECRET,
  CLIENT_URL: envVars.CLIENT_URL,
  CLOUD_NAME: envVars.CLOUD_NAME,
  API_KEY: envVars.API_KEY,
  API_SECRET: envVars.API_SECRET,
  // NODE_ENV: envVars.NODE_ENV,
};

export default config;
