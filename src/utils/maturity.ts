import type { MaturityLevel } from '../types/assessment';

export function isMaturityLevel(value: unknown): value is MaturityLevel {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}
