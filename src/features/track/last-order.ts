const KEY = 'wecodeux-last-order';

// Remembered on this device only, so the customer doesn't have to look the code up.
export function rememberOrder(ref: string) {
  try {
    localStorage.setItem(KEY, ref);
  } catch {}
}

export function lastOrder() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
