import 'server-only';
import { existsSync } from 'node:fs';

export function cardImage(id: string) {
  const scan = `/images/pokemon/scans/${id}.webp`;
  return existsSync(`public${scan}`) ? scan : `/images/pokemon/${id}.webp`;
}
