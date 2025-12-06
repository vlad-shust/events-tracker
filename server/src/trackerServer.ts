import Fastify, { type FastifyError } from 'fastify';
import cors from '@fastify/cors';
import { registerTrackRoute } from './trackRoute.js';
import { registerTrackerScriptRoute } from './trackerScriptRoute.js';
import { PAGES_PORT } from './config.js';

export const createTrackerServer = async () => {
  const app = Fastify({ logger: true });

  app.setErrorHandler((error: FastifyError, request, reply) => {
    if (error.validation) {
      reply.status(422).send({ message: 'Validation Error', details: error.validation });

      return;
    }

    void reply.send(error);
  });

  await app.register(cors, {
    origin: `http://localhost:${PAGES_PORT}`,
  });

  app.get('/health', async () => ({ status: 'ok' }));

  registerTrackRoute(app);
  registerTrackerScriptRoute(app);

  return app;
};
