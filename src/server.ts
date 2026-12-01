import { app } from './app.js';

const PORT = process.env.PORT;
const BASE_URL = `http://localhost:${PORT}`;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${BASE_URL}`);
});
