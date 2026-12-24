import './env.js';
import { createApp } from './app.js';
import { openDatabase } from './db/connection.js';

const port = Number(process.env.PORT) || 3000;
const app = createApp(openDatabase());

app.listen(port, (error) => {
  if (error) {
    console.error(`The backend could not start on port ${port}: ${error.message}`);
    process.exit(1);
  }
  console.log(`BeautyBook backend: http://localhost:${port}/health`);
});
