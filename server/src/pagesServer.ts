import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createPagesServer = () => {
  const app = Fastify({ logger: true });

  const publicDir = path.join(__dirname, '../../public');

  app.register(fastifyStatic, {
    root: publicDir,
    prefix: '/',
  });

  return app;
};
