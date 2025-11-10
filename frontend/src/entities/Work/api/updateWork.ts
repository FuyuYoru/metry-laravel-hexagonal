import { WorkPaths } from "@shared/api/apiPaths";
import { api } from "@shared/api/axiosInstance";
import { Work } from "../model/types";

export const updateWork = async (id: number, data: Partial<Omit<Work, 'id'>>): Promise<Work> => {
    const response = await api.patch(WorkPaths.UPDATE(id), data);
    return response.data;
};