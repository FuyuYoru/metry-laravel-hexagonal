import { ApartmentPaths } from "@shared/api/apiPaths";
import { ApartmentWork } from "../model/types";
import { api } from "@shared/api/axiosInstance";

export const createApartmentWorks = async (data: Omit<ApartmentWork, "id">): Promise<{ data: ApartmentWork }> => {
    const response = await api.post(ApartmentPaths.WORKS_CREATE, data);
    return response.data;
};