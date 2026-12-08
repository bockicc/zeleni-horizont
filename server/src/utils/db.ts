import { env } from '../config/env.js';

export function dbBool(value: boolean): boolean | number {
  return env.dbClient === 'sqlite3' ? (value ? 1 : 0) : value;
}

export function fromDbBool(value: unknown): boolean {
  return value === true || value === 1 || value === '1';
}

export function dbNow(): string | Date {
  return env.dbClient === 'sqlite3' ? new Date().toISOString() : new Date();
}

export function toIso(value: unknown): string {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  return new Date(String(value)).toISOString();
}
