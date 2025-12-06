import { MongoClient, type Db, type Collection } from 'mongodb';
import { MONGO_URI, MONGO_DB_NAME, MONGO_TRACKS_COLLECTION } from './config.js';
import type { TrackEvent } from '@shared/types.js';

let client: MongoClient | null = null;
let db: Db | null = null;

const connect = async (): Promise<Db> => {
  if (db) return db;

  client = new MongoClient(MONGO_URI);

  await client.connect();
  db = client.db(MONGO_DB_NAME);

  return db;
};

export const getTrackCollection = async (): Promise<Collection<TrackEvent>> => {
  const database = await connect();

  return database.collection<TrackEvent>(MONGO_TRACKS_COLLECTION);
};
