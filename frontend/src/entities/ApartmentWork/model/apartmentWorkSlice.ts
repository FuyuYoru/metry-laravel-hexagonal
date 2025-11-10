// entities/ApartmentWork/model/apartmentWorkSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { getListApartmentWorksThunk, createApartmentWorkThunk, updateApartmentWorkThunk } from "./thunks";
import { ApartmentWork } from "./types";

interface ListData {
  ids: number[];
  total: number;
}

interface ApartmentWorksState {
  entities: Record<number, ApartmentWork>;
  lists: Record<string, ListData>;
  loading: boolean;
  error: string | null;
}

const initialState: ApartmentWorksState = {
  entities: {},
  lists: {},
  loading: false,
  error: null,
};

export const apartmentWorksSlice = createSlice({
  name: "apartmentWorks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getListApartmentWorksThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getListApartmentWorksThunk.fulfilled, (state, action) => {
        state.loading = false;
        const { works, key, total } = action.payload;
        works.forEach((w) => {
          state.entities[w.id!] = w;
        });
        state.lists[key] = { ids: works.map((w) => w.id!), total };
      })
      .addCase(getListApartmentWorksThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch apartment works";
      })

      .addCase(createApartmentWorkThunk.fulfilled, (state, action) => {
        const w = action.payload;
        state.entities[w.id!] = w;
      })

      .addCase(updateApartmentWorkThunk.fulfilled, (state, action) => {
        const w = action.payload;
        state.entities[w.id!] = w;
      });
  },
});

export const apartmentWorksReducer = apartmentWorksSlice.reducer;
