import express from 'express';
import incidentRouter from './routes/indicent.route.js';

export const app = express();
app.disable('x-powered-by');

app.use(express.json()); // BODY ==> JSON

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/v1/incidents', incidentRouter);
