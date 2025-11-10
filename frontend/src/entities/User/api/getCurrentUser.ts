import { UserPaths } from "@shared/api/apiPaths"
import { api } from "@shared/api/axiosInstance"

export const getCurrentUser = async () => {
    const response = await api.get(UserPaths.CURRENT);

    return response.data;
} 