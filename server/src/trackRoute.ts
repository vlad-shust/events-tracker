import type { FastifyInstance } from 'fastify';
import { Ajv } from 'ajv';
import type { TrackRequest } from '@shared/types.js';
import { insertEvents } from './repository.js';

const ajv = new Ajv();

const trackRequestSchema = {
  type: 'array',
  items: {
    type: 'object',
    required: ['event', 'tags', 'url', 'title', 'ts'],
    properties: {
      event: { type: 'string' },
      tags: { type: 'array', items: { type: 'string' } },
      url: { type: 'string' },
      title: { type: 'string' },
      ts: { type: 'number' },
    },
    additionalProperties: false,
    minItems: 1,
  },
};

const validateTrackRequest = ajv.compile(trackRequestSchema);

export const registerTrackRoute = (app: FastifyInstance) => {
  app.post<{ Body: string }>('/track', async (request, reply) => {
    let events: TrackRequest;

    try {
      events = JSON.parse(request.body) as TrackRequest;
    } catch (parseError) {
      return reply.status(422).send({ message: 'Invalid JSON body' });
    }

    if (!validateTrackRequest(events)) {
      return reply
        .status(422)
        .send({ message: 'Validation Error', details: validateTrackRequest.errors });
    }

    reply.code(200).send({ ok: true });

    insertEvents(events).catch((err) => {
      request.log.error({ err }, 'Failed to insert events');
    });
  });
};
