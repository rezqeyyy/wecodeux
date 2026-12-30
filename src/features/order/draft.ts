import type { Contact } from '@/domain/order';
import type { Selection } from '@/domain/quote';

const KEY = 'wecodeux-order';
type Draft = { selection?: Partial<Selection>; contact?: Partial<Contact> };

// Storage can be blocked or full. A lost draft is no reason to break the page.
export function loadDraft(): Draft | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}

export function saveDraft(draft: Draft) {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {}
}

export function clearDraft() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
