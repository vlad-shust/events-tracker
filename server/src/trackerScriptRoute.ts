import type { FastifyInstance } from 'fastify';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const registerTrackerScriptRoute = (app: FastifyInstance) => {
  const trackerPath = path.join(__dirname, '../../dist/tracker-client/tracker.js');

  app.get('/tracker', async (_request, reply) => {
    const file = await fs.readFile(trackerPath, 'utf-8');

    reply.type('application/javascript').send(file);
  });
};
