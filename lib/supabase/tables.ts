// Single source of truth for table names. One shared database serves many
// apps, so EVERY table is prefixed with this app's id. Never type a raw
// table-name string anywhere else — add an entry here and import TABLES.
const APP_ID = process.env.EXPO_PUBLIC_APP_ID ?? 'app';

export const prefixed = (name: string): string => `${APP_ID}_${name}`;

// Add one entry per table as you create it via a migration, e.g.:
//   tasks: prefixed('tasks'),
export const TABLES: Record<string, string> = {};
