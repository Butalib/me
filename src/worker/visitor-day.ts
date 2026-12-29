const DAY_MS = 86_400_000;
const QUESTIONS_A_DAY = 30;

interface DayStorage {
  get(key: 'asked'): Promise<number | undefined>;
  put(key: 'asked', asked: number): Promise<void>;
  setAlarm(time: number): Promise<void>;
  deleteAll(): Promise<void>;
}

/** Counts the questions of one visitor. It holds a number only, and is wiped a day after the first question. */
export class VisitorDay {
  constructor(private readonly state: { storage: DayStorage }) {}

  async fetch(): Promise<Response> {
    const { storage } = this.state;
    const asked = (await storage.get('asked')) ?? 0;
    if (asked >= QUESTIONS_A_DAY) {
      return new Response(null, { status: 429 });
    }
    if (asked === 0) {
      await storage.setAlarm(Date.now() + DAY_MS);
    }
    await storage.put('asked', asked + 1);
    return new Response(null, { status: 204 });
  }

  async alarm(): Promise<void> {
    await this.state.storage.deleteAll();
  }
}

/** One IPv6 visitor owns a whole /64 block, so only the first half of the address counts. */
export function nameVisitor(address: string | null): string {
  if (!address?.includes(':')) {
    return address ?? 'unknown';
  }
  const [head, tail = ''] = address.toLowerCase().split('::');
  const start = head.split(':').filter(Boolean);
  const end = tail.split(':').filter(Boolean);
  const zeros = Array<string>(Math.max(0, 8 - start.length - end.length)).fill('0');
  return [...start, ...zeros, ...end].slice(0, 4).join(':');
}
