import { Router } from 'express';

// Tells us whether the server and the database are working.
export function createHealthRouter(db) {
  const router = Router();

  router.get('/health', (request, response) => {
    try {
      db.prepare('SELECT 1').get();
      response.json({ status: 'ok', database: 'ok' });
    } catch (error) {
      // The details go to our own log, never to the visitor.
      console.error('Health check failed:', error.message);
      response.status(503).json({ status: 'error', database: 'unavailable' });
    }
  });

  return router;
}
