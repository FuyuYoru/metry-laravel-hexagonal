import { api } from "@shared/api/axiosInstance";
import { Apartment } from "../model/types";
import { ApartmentPaths } from "@shared/api/apiPaths";

export const updateApartment = async (id: number, data: Partial<Omit<Apartment, "id">>): Promise<{ data: Apartment }> => {
    const response = await api.patch(ApartmentPaths.UPDATE(id), data);
    return response.data;
}