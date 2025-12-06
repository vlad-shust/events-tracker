import type { TrackEvent } from '@shared/types.js';
import { getTrackCollection } from './mongo.js';

export const insertEvents = async (events: TrackEvent[]): Promise<void> => {
  if (!events.length) return;

  const collection = await getTrackCollection();
  await collection.insertMany(events);
};
