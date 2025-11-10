// entities/ApartmentWork/model/thunks.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { ApartmentWork, ApartmentWorkFilter, ApartmentWorkOrder } from "./types";
import { createApartmentWorks } from "../api/createApartmentWork";
import { getListApartmentWorks } from "../api/getListApartmentWorks";
import { updateApartmentWork } from "../api/updateApartmentWork";

export const getListApartmentWorksThunk = createAsyncThunk<
    { works: ApartmentWork[]; key: string; total: number },
    { filter?: ApartmentWorkFilter; order?: ApartmentWorkOrder; offset?: number; count?: number },
    { rejectValue: string }
>(
    "apartmentWorks/getList",
    async ({ filter, order, offset = 0, count = 50 }, { rejectWithValue }) => {
        const key = JSON.stringify({ filter, order, offset, count });
        try {
            const { data, total } = await getListApartmentWorks(filter, order, offset, count);
            return { works: data, key, total };
        } catch (err: any) {
            return rejectWithValue(err.message || "Failed to fetch apartment works");
        }
    }
);

export const createApartmentWorkThunk = createAsyncThunk<
    ApartmentWork,
    Omit<ApartmentWork, "id">,
    { rejectValue: string }
>("apartmentWorks/create", async (data, { rejectWithValue }) => {
    try {
        const response = await createApartmentWorks(data);
        return response.data
    } catch (err: any) {
        return rejectWithValue(err.message || "Failed to create apartment work");
    }
});

export const updateApartmentWorkThunk = createAsyncThunk<
    ApartmentWork,
    { id: number; data: Partial<Omit<ApartmentWork, "id">> },
    { rejectValue: string }
>("apartmentWorks/update", async ({ id, data }, { rejectWithValue }) => {
    try {
        const response = await updateApartmentWork(id, data);
        return response.data
    } catch (err: any) {
        return rejectWithValue(err.message || "Failed to update apartment work");
    }
});
