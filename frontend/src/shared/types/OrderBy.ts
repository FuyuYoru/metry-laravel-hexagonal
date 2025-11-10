export type OrderBy<K extends string> = {
  field: K;
  direction: 'asc' | 'desc';
};