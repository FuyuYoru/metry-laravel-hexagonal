import { api } from "@shared/api/axiosInstance";
import { Apartment } from "../model/types";
import { ApartmentPaths } from "@shared/api/apiPaths";

export const getApartmentById = async (id: number): Promise<{data: Apartment}> => {
    const resposne = await api.get(ApartmentPaths.SHOW(id));
    return resposne.data
}