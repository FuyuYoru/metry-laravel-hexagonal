export enum FilterOperator {
  EQ = 'eq',
  NE = 'ne',
  IN = 'in',
  NIN = 'nin',
  GT = 'gt',
  GTE = 'gte',
  LT = 'lt',
  LTE = 'lte',
  LIKE = 'like',
}

export type Filter<K extends string, O extends FilterOperator = FilterOperator> = {
  [P in K]?: {
    operator: O;
    value: any;
  };
};