import { AuthPaths } from "@shared/api/apiPaths"
import { api } from "@shared/api/axiosInstance"

export const signIn = async (login: string, password: string) => {
    const response = await api.post(AuthPaths.LOGIN, {
        login, password
    })

    return response.data;
}