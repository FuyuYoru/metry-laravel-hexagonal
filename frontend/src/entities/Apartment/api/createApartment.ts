import { ApartmentPaths } from "@shared/api/apiPaths";
import { Apartment } from "../model/types";
import { api } from "@shared/api/axiosInstance";

export const createApartment = async (data: Omit<Apartment, "id">): Promise<{ data: Apartment }> => {
    const response = await api.post(ApartmentPaths.CREATE, data);
    return response.data;
};