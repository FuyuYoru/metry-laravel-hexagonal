import { ApartmentPaths } from "@shared/api/apiPaths";
import { ApartmentWork, ApartmentWorkFilter, ApartmentWorkOrder } from "../model/types";
import { api } from "@shared/api/axiosInstance";

export const getListApartmentWorks = async (
    filter: ApartmentWorkFilter = {},
    order?: ApartmentWorkOrder,
    offset: number = 0,
    count: number = 50
): Promise<{ data: ApartmentWork[], total: number }> => {
    const response = await api.post(ApartmentPaths.WORKS_LIST, {
        filter,
        order,
        offset,
        count
    })

    return response.data
}