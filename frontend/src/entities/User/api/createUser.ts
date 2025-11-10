import { UserPaths } from "@shared/api/apiPaths";
import { User } from "../model/types";
import { api } from "@shared/api/axiosInstance";

export const createUser = async (data: Pick<User, 'login' | 'firstname' | 'lastname'| 'role'> & { password: string }): Promise<{ data: User }> => {
    const response = await api.post(UserPaths.CREATE, data);
    return response.data;
};