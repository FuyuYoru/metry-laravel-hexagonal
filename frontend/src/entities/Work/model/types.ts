import { Filter } from "@shared/types/Filter";

export interface Work {
  id: number;
  title: string;
  price: number;
  unit?: string | null;
}

export type WorkFilter = Filter<'id' | 'title' | 'price' | 'unit'>;
export type WorkOrder = {
  [key: string]: 'asc' | 'desc';
};