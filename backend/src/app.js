import express from 'express';
import { createHealthRouter } from './routes/health.js';

export function createApp(db) {
  const app = express();
  app.disable('x-powered-by');
  app.use(createHealthRouter(db));
  return app;
}
