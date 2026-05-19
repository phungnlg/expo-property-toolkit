import Papa from 'papaparse';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Professional {
  id: string;
  name: string;
  profession: string;
  region: string;
  email: string;
  phone: string;
}

const SHEET_ID = 'REPLACE_WITH_PUBLISHED_SHEET_ID';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`;
const CACHE = 'directory/cache/v1';

const FALLBACK: Professional[] = [
  { id: 'p1', name: 'Studio Bianchi', profession: 'Architect', region: 'Lazio', email: 'studio@bianchi.it', phone: '+39 06 555 0101' },
  { id: 'p2', name: 'Geom. Russo', profession: 'Geometra', region: 'Tuscany', email: 'russo@geo.it', phone: '+39 055 555 0102' },
  { id: 'p3', name: 'Notaio De Luca', profession: 'Notaio', region: 'Lombardy', email: 'notaio@deluca.it', phone: '+39 02 555 0103' },
  { id: 'p4', name: 'Avv. Conti', profession: 'Avvocato', region: 'Sicily', email: 'conti@studio.it', phone: '+39 091 555 0104' },
  { id: 'p5', name: 'Impresa Romano', profession: 'Builder', region: 'Puglia', email: 'romano@impresa.it', phone: '+39 080 555 0105' },
];

export async function loadDirectory(): Promise<Professional[]> {
  try {
    const res = await fetch(SHEET_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const parsed = Papa.parse<Professional>(text, { header: true, skipEmptyLines: true });
    const rows = parsed.data.filter((r) => r.name);
    if (rows.length) {
      await AsyncStorage.setItem(CACHE, JSON.stringify(rows));
      return rows;
    }
  } catch {
    /* fall through */
  }
  const cached = await AsyncStorage.getItem(CACHE);
  if (cached) return JSON.parse(cached);
  return FALLBACK;
}
