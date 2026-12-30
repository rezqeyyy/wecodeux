import 'server-only';
import { cache } from 'react';
import { defaultPrices, defaultSettings, type Prices, type Settings } from '@/domain/catalog';
import { hasDatabase, supabase, unwrap } from '../supabase';

type ConfigKey = 'prices' | 'settings';

/** If the database can't be reached, visitors see the starting prices instead of an error page. */
async function read<T>(key: ConfigKey): Promise<Partial<T>> {
  if (!hasDatabase) return {};
  try {
    const row = unwrap(await supabase().from('config').select('value').eq('key', key).maybeSingle());
    return (row?.value as Partial<T>) ?? {};
  } catch (error) {
    console.error(`Reading ${key} failed`, error);
    return {};
  }
}

async function write(key: ConfigKey, value: Prices | Settings) {
  unwrap(await supabase().from('config').upsert({ key, value }));
}

// cache(): one page can ask for these many times and still make a single request.
export const getPrices = cache(async (): Promise<Prices> => {
  return { ...defaultPrices, ...((await read<Prices>('prices')) as Prices) };
});
export const getSettings = cache(async (): Promise<Settings> => {
  return { ...defaultSettings, ...(await read<Settings>('settings')) };
});

export const savePrices = (prices: Prices) => write('prices', prices);
export const saveSettings = (settings: Settings) => write('settings', settings);
