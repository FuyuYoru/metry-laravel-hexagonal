import { WorkPaths } from "@shared/api/apiPaths";
import { api } from "@shared/api/axiosInstance";
import { WorkFilter, WorkOrder, Work } from "../model/types";

export const getListWorks = async (
    filter: WorkFilter = {},
    order?: WorkOrder,
    offset: number = 0,
    count: number = 50
): Promise<{ data: Work[]; total: number }> => {
    const response = await api.post(WorkPaths.LIST, { filter, order, offset, count });
    return response.data;
};