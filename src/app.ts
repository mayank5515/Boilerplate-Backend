import express from 'express';
import morgan from 'morgan';
import { colorSuccessFormat, successHandler } from './config/morgan.js';
const app = express();

// ALL REQ LOGS TO CONSOLE
app.use(morgan(colorSuccessFormat));
//ALL REQ WRITES TO FILES
app.use(successHandler);


app.get('/', (req, res) => {
    res.send('Hey there!');
})

export default app;