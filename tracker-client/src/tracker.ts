import type { TrackEvent, Tracker } from '@shared/types.js';
import { sendEvents, sendEventsBeacon } from './transport.js';

const INTERVAL_MS = 1000;
const MAX_BUFFER_SIZE = 3;

export class TrackerIml implements Tracker {
  private buffer: TrackEvent[] = [];
  private lastSendAt = 0;
  private sending = false;
  private flushTImeoutId: number | null = null;

  constructor(private endpoint: string) {
    window.addEventListener('beforeunload', () => {
      this.flushOnUnload();
    });

    window.addEventListener('visibilityChange', () => {
      if (document.visibilityState === 'hidden') {
        this.flushOnUnload();
      }
    });

    document.body.addEventListener('click', this.handleLinkClick.bind(this));
  }

  private async handleLinkClick(e: MouseEvent): Promise<void> {
    const target = e.target as HTMLElement;
    const anchor = target.closest('a');

    if (anchor?.href && anchor?.target !== '_blank') {
      e.preventDefault();

      await this.flush();
      window.location.href = anchor.href;
    }
  }

  track(event: string, ...tags: string[]): void {
    const eventToTrack: TrackEvent = {
      event,
      tags,
      url: window.location.href,
      title: document.title,
      ts: Math.floor(Date.now() / INTERVAL_MS),
    };

    this.buffer.push(eventToTrack);
    this.scheduleFlush();
  }

  private scheduleFlush(): void {
    if (this.buffer.length >= MAX_BUFFER_SIZE) {
      void this.flush();

      return;
    }

    const now = Date.now();
    const sinceLast = now - this.lastSendAt;

    if (sinceLast >= INTERVAL_MS) {
      void this.flush();

      return;
    }

    if (this.flushTImeoutId === null) {
      const delay = INTERVAL_MS - sinceLast;

      this.flushTImeoutId = window.setTimeout(() => {
        this.flushTImeoutId = null;
        void this.flush();
      }, delay);
    }
  }

  public async flush(): Promise<void> {
    if (this.sending) return;
    if (!this.buffer.length) return;

    const eventsToSend = this.buffer;
    this.buffer = [];
    this.sending = true;
    this.lastSendAt = Date.now();

    try {
      await sendEvents(eventsToSend, this.endpoint);

      if (this.buffer.length) {
        this.scheduleFlush();
      }
    } catch (err) {
      this.buffer.unshift(...eventsToSend); // not the best solution in general, but fine for the small buffer (ideally to use linked list)

      window.setTimeout(() => {
        this.scheduleFlush();
      }, INTERVAL_MS);
    } finally {
      this.sending = false;
    }
  }

  private flushOnUnload(): void {
    if (!this.buffer.length) return;

    sendEventsBeacon(this.buffer, this.endpoint);
  }
}
