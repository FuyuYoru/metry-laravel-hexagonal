import { createSlice } from '@reduxjs/toolkit';
import { Work } from './types';
import { createWorkThunk, getListWorksThunk, updateWorkThunk } from './thunks';

interface ListData {
    ids: number[];
    total: number;
}

interface WorksState {
    entities: Record<number, Work>;
    lists: Record<string, ListData>;
    loading: boolean;
    error: string | null;
}

const initialState: WorksState = {
    entities: {},
    lists: {},
    loading: false,
    error: null,
};

export const worksSlice = createSlice({
    name: 'works',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(getListWorksThunk.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getListWorksThunk.fulfilled, (state, action) => {
                state.loading = false;
                const { works, key, total } = action.payload;
                works.forEach(w => (state.entities[w.id] = w));
                state.lists[key] = { ids: works.map(w => w.id), total };
            })
            .addCase(getListWorksThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Ошибка при получении Работ';
            })
            .addCase(createWorkThunk.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createWorkThunk.fulfilled, (state, action) => {
                state.loading = false;
                const work = action.payload;
                state.entities[work.id] = work;
            })
            .addCase(createWorkThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to create work';
            })
            .addCase(updateWorkThunk.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateWorkThunk.fulfilled, (state, action) => {
                state.loading = false;
                const work = action.payload;
                state.entities[work.id] = work;
            })
            .addCase(updateWorkThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to update work';
            });
    },
});

export const worksReducer = worksSlice.reducer;
