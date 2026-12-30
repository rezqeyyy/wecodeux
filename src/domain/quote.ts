// The one place where a price is worked out. The browser uses it to show the total,
// the server runs it again before saving, so a changed page can't change the price.
import { bases, feats, maxPages, type Base, type Currency, type Prices, type Settings } from './catalog';
import { roundTo } from './money';

export type Selection = { base: string; feats: string[]; pages: number; rush: boolean };
export type QuoteLine = { name: string; amount: number };
export type Quote = {
  lines: QuoteLine[];
  subtotal: number;
  discount: number;
  total: number;
  days: number;
  normalDays: number;
  rushDays: number;
  rushCost: number;
  deposit: number;
};

const DEFAULT_BASE = 'company';
const DAYS_PER_EXTRA_PAGE = 0.5;
const RUSH_TIME = 0.65;

export function getBase(id: string): Base {
  return bases.find((b) => b.id === id) ?? bases.find((b) => b.id === DEFAULT_BASE)!;
}

export function getFeature(id: string) {
  return feats.find((f) => f.id === id);
}

/** Everything the finished website will have: what the base includes plus what was added. */
export function allFeatures(selection: Selection) {
  return [...getBase(selection.base).inc, ...selection.feats];
}

/** Drops unknown ids, things the base already includes, and features whose partner is missing. */
export function cleanSelection(input: Partial<Selection>): Selection {
  const base = getBase(input.base ?? '');
  const asked = new Set(Array.isArray(input.feats) ? input.feats : []);
  const has = (id: string) => base.inc.includes(id) || asked.has(id);
  const pages = Math.trunc(Number(input.pages)) || 0;
  return {
    base: base.id,
    feats: feats
      .filter((f) => asked.has(f.id) && !base.inc.includes(f.id) && (!f.needs || has(f.needs)))
      .map((f) => f.id),
    pages: Math.min(maxPages, Math.max(0, pages)),
    rush: input.rush === true,
  };
}

/** Turns a feature on or off, and brings its partner along. `partner` is set when that happened. */
export function toggleFeature(selection: Selection, id: string, on: boolean) {
  const feature = getFeature(id);
  if (!feature) return { selection, partner: undefined };

  if (on) {
    const missing =
      feature.needs && !allFeatures(selection).includes(feature.needs) ? feature.needs : undefined;
    const next = [...selection.feats, id, ...(missing ? [missing] : [])];
    return { selection: cleanSelection({ ...selection, feats: next }), partner: missing };
  }
  const dependent = feats.find((f) => f.needs === id && selection.feats.includes(f.id))?.id;
  const next = selection.feats.filter((f) => f !== id && f !== dependent);
  return { selection: cleanSelection({ ...selection, feats: next }), partner: dependent };
}

/** Finds the features and extra pages of a saved order again, from the names on its lines. */
export function selectionFromLines(base: string, lines: QuoteLine[]): Selection {
  const names = lines.map((line) => line.name);
  const pages = names.map((name) => name.match(/^Extra pages × (\d+)$/)?.[1]).find(Boolean);
  return cleanSelection({
    base,
    feats: feats.filter((feature) => names.includes(feature.name)).map((feature) => feature.id),
    pages: Number(pages ?? 0),
    rush: names.includes('Rush delivery'),
  });
}

type QuoteInput = {
  selection: Selection;
  currency: Currency;
  prices: Prices;
  settings: Settings;
  percent?: number;
};

export function makeQuote({ selection, currency, prices, settings, percent = 0 }: QuoteInput): Quote {
  const base = getBase(selection.base);
  const picked = feats.filter((f) => selection.feats.includes(f.id));
  const priceOf = (id: string) => prices[id][currency];

  const lines: QuoteLine[] = [{ name: base.name, amount: priceOf(base.id) }];
  if (selection.pages) {
    lines.push({ name: `Extra pages × ${selection.pages}`, amount: priceOf('page') * selection.pages });
  }
  for (const feature of picked) lines.push({ name: feature.name, amount: priceOf(feature.id) });

  const work = lines.reduce((sum, line) => sum + line.amount, 0);
  const rushCost = roundTo((work * settings.rush) / 100, currency);
  if (selection.rush) lines.push({ name: 'Rush delivery', amount: rushCost });

  const subtotal = work + (selection.rush ? rushCost : 0);
  const discount = roundTo((subtotal * percent) / 100, currency);

  const total = subtotal - discount;

  const days =
    base.days +
    selection.pages * DAYS_PER_EXTRA_PAGE +
    picked.reduce((sum, feature) => sum + feature.days, 0);
  const normalDays = Math.ceil(days);
  const rushDays = Math.ceil(days * RUSH_TIME);

  return {
    lines,
    subtotal,
    discount,
    total,
    deposit: roundTo((total * settings.deposit) / 100, currency),
    days: selection.rush ? rushDays : normalDays,
    normalDays,
    rushDays,
    rushCost,
  };
}
