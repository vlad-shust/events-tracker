export interface TrackEvent {
  event: string;
  tags: string[];
  url: string;
  title: string;
  ts: number;
}

export type TrackRequest = TrackEvent[];

export interface Tracker {
  track(event: string, ...tags: string[]): void;
}
