import { createAsyncThunk } from "@reduxjs/toolkit";
import { Apartment, ApartmentFilter, ApartmentOrder } from "./types";
import { createApartment } from "../api/createApartment";
import { getListApartments } from "../api/getListApartments";
import { updateApartment } from "../api/updateApartment";
import { getApartmentById } from "../api/getApartmentById";

export const getApartmentThunk = createAsyncThunk<Apartment, number>(
    'apartments/getApartment',
    async (id, { rejectWithValue }) => {
        try {
            const response = await getApartmentById(id);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const getListApartmentsThunk = createAsyncThunk<
    { apartments: Apartment[]; key: string; total: number },
    { filter?: ApartmentFilter; order?: ApartmentOrder; offset?: number; count?: number },
    { rejectValue: string }
>(
    "apartments/getList",
    async ({ filter, order, offset = 0, count = 50 }, { rejectWithValue }) => {
        const key = JSON.stringify({ filter, order, offset, count });
        try {
            const { data, total } = await getListApartments(filter, order, offset, count);
            return { apartments: data, key, total };
        } catch (err: any) {
            return rejectWithValue(err.message || "Failed to fetch apartments");
        }
    }
);

export const createApartmentThunk = createAsyncThunk<
    Apartment,
    Omit<Apartment, "id">,
    { rejectValue: string }
>(
    "apartments/create",
    async (data, { rejectWithValue }) => {
        try {
            const response = await createApartment(data);
            return response.data
        } catch (err: any) {
            return rejectWithValue(err.message || "Failed to create apartment");
        }
    }
);

export const updateApartmentThunk = createAsyncThunk<
    Apartment,
    { id: number; data: Partial<Omit<Apartment, "id">> },
    { rejectValue: string }
>(
    "apartments/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await updateApartment(id, data);
            return response.data
        } catch (err: any) {
            return rejectWithValue(err.message || "Failed to update apartment");
        }
    }
);
