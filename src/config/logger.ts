//LOGGER 
import winston from 'winston';
import { config } from './config.js';
import chalk from 'chalk';
const { createLogger, format, transports } = winston;
const { combine, timestamp, printf } = format;

const colorLoggingFormat = printf(({ level, message, timestamp, stack }) => {
    return `${chalk.black.bgWhite(timestamp)} [${(level)}]: ${chalk.cyan(message)} ${stack ? `\n${stack}` : ''}`;
});

const logger = createLogger({
    level: config.nodeEnv === 'development' ? 'debug' : 'info',
    format: combine(
        config.nodeEnv === 'development' ? format.colorize() : format.uncolorize(),
        timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        colorLoggingFormat
    ),
    transports: [
        new transports.Console(),
    ]
})
export default logger;

