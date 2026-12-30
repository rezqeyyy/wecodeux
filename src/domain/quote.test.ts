import { describe, expect, it } from 'vitest';
import {
  bases,
  currencies,
  currencyForCountry,
  defaultPrices as prices,
  defaultSettings as settings,
  feats,
} from './catalog';
import { money } from './money';
import { cleanSelection, makeQuote, selectionFromLines, toggleFeature } from './quote';

const select = cleanSelection;

describe('cleanSelection', () => {
  it('drops unknown, included and repeated features', () => {
    const result = select({ base: 'booking', feats: ['photo', 'photo', 'book', 'hack'] });
    expect(result.feats).toEqual(['photo']);
  });
  it('drops the report when there is no dashboard', () => {
    expect(select({ base: 'company', feats: ['report'] }).feats).toEqual([]);
    expect(select({ base: 'system', feats: ['report'] }).feats).toEqual(['report']);
  });
  it('keeps pages between 0 and 10', () => {
    expect(select({ pages: -3 }).pages).toBe(0);
    expect(select({ pages: 99 }).pages).toBe(10);
    expect(select({ pages: NaN }).pages).toBe(0);
  });
});

describe('toggleFeature', () => {
  it('brings the dashboard along with the report, and takes both away', () => {
    const added = toggleFeature(select({ base: 'company' }), 'report', true);
    expect(added).toMatchObject({ partner: 'dash', selection: { feats: ['dash', 'report'] } });
    const removed = toggleFeature(added.selection, 'dash', false);
    expect(removed).toMatchObject({ partner: 'report', selection: { feats: [] } });
  });
});

describe('makeQuote', () => {
  it('adds up lines, rush and a code', () => {
    const selection = select({ base: 'company', feats: ['photo', 'pay'], pages: 2, rush: true });
    const quote = makeQuote({ selection, currency: 'MYR', prices, settings, percent: 10 });
    // 700 + 130 + 100 + 450 = 1380, rush 20% = 276, total 1656, 10% off = 166
    expect(quote).toMatchObject({ rushCost: 276, subtotal: 1656, discount: 166, total: 1490 });
    expect(quote.lines.reduce((sum, line) => sum + line.amount, 0)).toBe(quote.subtotal);
  });
  it('rounds rupiah to whole thousands', () => {
    const quote = makeQuote({
      selection: select({ base: 'onepage' }),
      currency: 'IDR',
      prices,
      settings,
      percent: 7,
    });
    expect(quote.discount % 1000).toBe(0);
  });
  it('never makes a package dearer than its parts', () => {
    for (const currency of currencies) {
      const price = (id: string) => prices[id][currency];
      expect(price('booking')).toBeLessThanOrEqual(price('company') + price('book') + price('wa'));
      expect(price('system')).toBeLessThanOrEqual(price('onepage') + price('login') + price('dash'));
      expect(price('company')).toBeLessThanOrEqual(price('onepage') + 4 * price('page'));
    }
  });
});

it('has a price in every currency for everything that can be ordered', () => {
  for (const { id } of [...bases, ...feats])
    for (const c of currencies) expect(prices[id][c]).toBeGreaterThan(0);
});

it('picks the currency by country', () => {
  expect(['ID', 'MY', 'SA', ''].map(currencyForCountry)).toEqual(['IDR', 'MYR', 'USD', 'MYR']);
});

it('writes money the way each country does', () => {
  expect([money(1500, 'MYR'), money(1_500_000, 'IDR'), money(99, 'USD')]).toEqual([
    'RM 1,500',
    'Rp 1.500.000',
    'US$99',
  ]);
});

it('finds the selection of a saved order again', () => {
  const selection = select({ base: 'booking', feats: ['photo', 'dash', 'report'], pages: 3, rush: true });
  const { lines } = makeQuote({ selection, currency: 'USD', prices, settings });
  expect(selectionFromLines('booking', lines)).toEqual(selection);
});
