import { Filter } from "@shared/types/Filter";
import { OrderBy } from "@shared/types/OrderBy";

export interface User {
  id: number;
  login: string;
  firstname: string;
  lastname: string;
  email?: string;
  role: UserRole;
  is_blocked: boolean;
}


export type UserRole = 'admin' | 'master';
export type UserFilter = Filter<'id' | 'login' | 'email' | 'role'>;
export type UserOrder = {
  [key: string]: 'asc' | 'desc';
};