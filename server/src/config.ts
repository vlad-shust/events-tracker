import dotenv from 'dotenv';
dotenv.config();

export const TRACKER_PORT = Number(process.env.TRACKER_PORT) || 8888;
export const PAGES_PORT = Number(process.env.PAGES_PORT) || 50000;
export const MONGO_URI = process.env.MONGO_URI ?? 'mongodb://localhost:27017/event-analytics';

export const MONGO_DB_NAME = process.env.MONGO_DB_NAME ?? 'events-analytics';
export const MONGO_TRACKS_COLLECTION = process.env.MONGO_TRACKS_COLLECTION ?? 'tracks';
