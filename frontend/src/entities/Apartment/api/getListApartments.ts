import { ApartmentPaths } from "@shared/api/apiPaths";
import { Apartment, ApartmentFilter, ApartmentOrder } from "../model/types";
import { api } from "@shared/api/axiosInstance";

export const getListApartments = async (
    filter: ApartmentFilter = {},
    order?: ApartmentOrder,
    offset: number = 0,
    count: number = 50
): Promise<{ data: Apartment[], total: number }> => {
    const response = await api.post(ApartmentPaths.LIST, {
        filter,
        order,
        offset,
        count
    })

    return response.data
}