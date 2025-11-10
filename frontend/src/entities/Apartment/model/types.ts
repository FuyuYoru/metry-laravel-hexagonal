import { Filter } from "@shared/types/Filter";

export interface Apartment {
  id: number;
  address: string | null;
  number: string | null;
  note: string | null;
}

export type ApartmentFilter = Filter<'id' | 'address' | 'number' | 'note'>;
export type ApartmentOrder = {
  [key: string]: 'asc' | 'desc';
};