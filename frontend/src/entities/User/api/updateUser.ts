import { UserPaths } from "@shared/api/apiPaths";
import { api } from "@shared/api/axiosInstance";
import { User } from "../model/types";

export const updateUser = async (id: number, data: Partial<Pick<User, 'login' | 'firstname' | 'lastname' | 'role'> & { password: string }>): Promise<{ data: User }> => {
  const response = await api.patch(`${UserPaths.UPDATE(id)}`, {
    ...data
  });
  return response.data;
};