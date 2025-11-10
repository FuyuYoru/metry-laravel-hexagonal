import { createSlice } from '@reduxjs/toolkit';
import { getListApartmentsThunk, createApartmentThunk, updateApartmentThunk, getApartmentThunk } from './thunks';
import { Apartment } from './types';

interface ListData {
  ids: number[];
  total: number;
}

interface ApartmentState {
  entities: Record<number, Apartment>;
  lists: Record<string, ListData>;
  loading: boolean;
  error: string | null;
}

const initialState: ApartmentState = {
  entities: {},
  lists: {},
  loading: false,
  error: null,
};

export const apartmentSlice = createSlice({
  name: 'apartment',
  initialState,
  reducers: {},
  extraReducers: builder => {

    // получение по id
    builder.addCase(getApartmentThunk.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getApartmentThunk.fulfilled, (state, action) => {
      state.loading = false;
      const apartment = action.payload;
      state.entities[apartment.id!] = apartment;
    });
    builder.addCase(getApartmentThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string || 'Failed to fetch apartment';
    });

    //Список
    builder.addCase(getListApartmentsThunk.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getListApartmentsThunk.fulfilled, (state, action) => {
      state.loading = false;
      const { apartments, key, total } = action.payload;
      apartments.forEach(a => {
        state.entities[a.id!] = a;
      });
      state.lists[key] = {
        ids: apartments.map(a => a.id!),
        total,
      };
    });
    builder.addCase(getListApartmentsThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to fetch apartments';
    });

    // создание
    builder.addCase(createApartmentThunk.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createApartmentThunk.fulfilled, (state, action) => {
      state.loading = false;
      const apartment = action.payload;
      state.entities[apartment.id!] = apartment;
    });
    builder.addCase(createApartmentThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to create apartment';
    });

    // изменение
    builder.addCase(updateApartmentThunk.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateApartmentThunk.fulfilled, (state, action) => {
      state.loading = false;
      const apartment = action.payload;
      state.entities[apartment.id!] = apartment;
    });
    builder.addCase(updateApartmentThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Failed to update apartment';
    });
  },
});

export const apartmentReducer = apartmentSlice.reducer;
