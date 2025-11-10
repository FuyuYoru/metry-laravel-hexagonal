import { AuthPaths } from "@shared/api/apiPaths"
import { api } from "@shared/api/axiosInstance"

export const signOut = async () => {
    const response = await api.post(AuthPaths.LOGOUT)

    return response.data;
}