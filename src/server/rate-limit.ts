import 'server-only';
import { getIp } from './region';

const MAX_KEYS = 5000;
const hits = new Map<string, number[]>();

type Limit = { max: number; minutes: number };

/** Slows down guessing and spam. Kept in memory, so each server instance counts on its own. */
export async function isRateLimited(action: string, { max, minutes }: Limit) {
  const key = `${action}:${await getIp()}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < minutes * 60_000);
  recent.push(now);
  if (hits.size > MAX_KEYS) hits.clear();
  hits.set(key, recent);
  return recent.length > max;
}
