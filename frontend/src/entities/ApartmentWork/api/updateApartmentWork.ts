import { api } from "@shared/api/axiosInstance";
import { ApartmentWork } from "../model/types";
import { ApartmentPaths } from "@shared/api/apiPaths";

export const updateApartmentWork = async (id: number, data: Partial<Omit<ApartmentWork, "id">>): Promise<{ data: ApartmentWork }> => {
    const response = await api.patch(ApartmentPaths.WORKS_UPDATE(id), data);
    return response.data;
}