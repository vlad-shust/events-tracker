// tracker-client/src/index.ts
import { TrackerIml } from './tracker.js';
import type { Tracker } from '@shared/types.js';

declare global {
  interface Window {
    tracker: Tracker;
  }
}

const queued: Array<IArguments | any[]> = (window as any).tracker?.q || [];

const endpoint = 'http://localhost:8888/track';
const tracker = new TrackerIml(endpoint);

window.tracker = tracker;

queued.forEach((args) => {
  const [event, ...tags] = Array.from(args) as [string, ...string[]];

  tracker.track(event, ...tags);
});
