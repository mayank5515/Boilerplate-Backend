import Joi from 'joi';
import dotenv from 'dotenv';

dotenv.config({
    path: '.env',
    quiet: true
})

const envSchema = Joi.object({
    PORT: Joi.number().default(3000),
    MONGODB_URI: Joi.string().uri().required(),
    MONGODB_PASSWORD: Joi.string().min(8).required(),
    NODE_ENV: Joi.string().valid('development', 'production').default('development')
}).unknown(true);

const { value: envVal, error } = envSchema.validate(process.env, {
    abortEarly: false
});

if (error) {
    throw new Error(`Environment variable validation error: ${error.message}`);
}


const config = {
    port: envVal.PORT,
    mongodbUri: envVal.MONGODB_URI,
    mongodbPassword: envVal.MONGODB_PASSWORD,
    nodeEnv: envVal.NODE_ENV
}
export {
    config
};