import { createAsyncThunk } from "@reduxjs/toolkit";
import { Work, WorkFilter, WorkOrder } from "./types";
import { createWork } from "../api/createWork";
import { getListWorks } from "../api/getListWork";
import { updateWork } from "../api/updateWork";

export const getListWorksThunk = createAsyncThunk<
    { works: Work[]; key: string; total: number },
    { filter?: WorkFilter; order?: WorkOrder; offset?: number; count?: number },
    { rejectValue: string }
>('works/getList', async ({ filter, order, offset = 0, count = 50 }, { rejectWithValue }) => {
    const key = JSON.stringify({ filter, order, offset, count });
    try {
        const { data, total } = await getListWorks(filter, order, offset, count);
        return { works: data, key, total };
    } catch (err: any) {
        return rejectWithValue(err.message || 'Failed to fetch works');
    }
});

export const createWorkThunk = createAsyncThunk<Work, Omit<Work, 'id'>, { rejectValue: string }>(
    'works/create',
    async (data, { rejectWithValue }) => {
        try {
            return await createWork(data);
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to create work');
        }
    }
);

export const updateWorkThunk = createAsyncThunk<Work, { id: number; data: Partial<Omit<Work, 'id'>> }, { rejectValue: string }>(
    'works/update',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            return await updateWork(id, data);
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to update work');
        }
    }
);