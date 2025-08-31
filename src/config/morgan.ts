import morgan from 'morgan';
import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import { config } from './config.js';
import { Request, Response } from 'express'
import { fileURLToPath } from 'url';
import logger from './logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
logger.info(path.resolve(__dirname, '../../logs'));
fs.mkdirSync(path.resolve(__dirname, '../../logs'), { recursive: true });
const accessLogStream = fs.createWriteStream(path.resolve(__dirname, '../../logs/access.log'), { flags: 'a' }) // flag 'a' means appending

const ipFormat = () => {
    return config.nodeEnv === 'production' ? ':remote-addr - ' : '--';
}

// morgan.token('message', (req, res) => res.locals.errorMessage || '');
const colorSuccessFormat = (tokens: any, req: Request, res: Response) => {
    return [
        chalk.gray(ipFormat()),
        chalk.blue(tokens.method(req, res)),
        chalk.yellow(tokens.url(req, res)),
        chalk.green(tokens.status(req, res)),
        chalk.cyan(tokens['response-time'](req, res) + ' ms'),
        // chalk.magenta(tokens['user-agent'](req, res)),
        chalk.white(tokens.date(req, res)),
        // chalk.red(tokens.message(req, res))
    ].join(' ');
}
const successFormat = `${ipFormat()} :method :url :status :response-time ms :user-agent :date`;

const successHandler = morgan(successFormat,
    {
        stream: accessLogStream,
        skip: (req, res) => {
            return res.statusCode >= 400;
        }
    }
)

export { successHandler, colorSuccessFormat };
