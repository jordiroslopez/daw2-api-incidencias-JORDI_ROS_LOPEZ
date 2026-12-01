import express from 'express';
import cors from 'cors';

export const app = express();
app.disable('x-powered-by');

app.use(cors());
app.use(express.json()); // BODY ==> JSON

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/v1'); // RUTA BASE
