import { WorkPaths } from "@shared/api/apiPaths";
import { api } from "@shared/api/axiosInstance";
import { Work } from "../model/types";

export const createWork = async (data: Omit<Work, 'id'>): Promise<Work> => {
    const response = await api.post(WorkPaths.CREATE, data);
    return response.data;
};