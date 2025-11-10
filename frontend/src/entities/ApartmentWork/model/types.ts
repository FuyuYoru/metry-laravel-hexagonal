import { Work } from "@entities/Work/model/types";
import { User } from "@entities/User/model/types";
import { Filter } from "@shared/types/Filter";

export interface ApartmentWork {
    id?: number;
    apartment_id: number;
    work_id: number;
    executor_id?: number | null;
    status: "pending" | "in_progress" | "done" | string;
    performed_at?: string | null;
    price?: number | null;
    note?: string | null;
    work?: Work | null;
    executor?: User | null;
}

export type ApartmentWorkFilter = Filter<'id' | 'apartment_id' | 'work_id' | 'executor_id'>;
export type ApartmentWorkOrder = {
    [key: string]: 'asc' | 'desc';
};