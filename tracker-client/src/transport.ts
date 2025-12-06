import type { TrackEvent } from '@shared/types.js';

export const sendEvents = async (events: TrackEvent[], endpoint: string): Promise<void> => {
  if (!events.length) return;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: JSON.stringify(events),
    keepalive: true,
  });

  if (!res.ok) {
    throw new Error(`Failed to send events: ${res.status}`);
  }
};

export const sendEventsBeacon = (events: TrackEvent[], endpoint: string) => {
  if (!events.length) return;
  if (!navigator.sendBeacon) return;

  const blob = new Blob([JSON.stringify(events)], {
    type: 'application/json',
  });

  navigator.sendBeacon(endpoint, blob);
};
