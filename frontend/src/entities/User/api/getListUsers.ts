import { UserPaths } from "@shared/api/apiPaths"
import { api } from "@shared/api/axiosInstance"
import { User, UserFilter, UserOrder } from "../model/types"

export const getListUsers = async (

    filter: UserFilter = {},
    order?: UserOrder,
    offset: number = 0,
    count: number = 50
): Promise<{ data: User[], total: number }> => {
    const response = await api.post(UserPaths.LIST, {
        filter,
        order,
        offset,
        count
    })

    return response.data
}