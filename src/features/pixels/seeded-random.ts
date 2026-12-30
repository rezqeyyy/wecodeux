/** Random numbers that are the same every time for the same seed. */
export function seededRandom(seed: number) {
  let state = seed * 7919;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}
