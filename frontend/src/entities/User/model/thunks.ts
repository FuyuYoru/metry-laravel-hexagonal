import { createAsyncThunk } from "@reduxjs/toolkit";
import { createUser } from "../api/createUser";
import { updateUser } from "../api/updateUser";
import { User, UserFilter, UserOrder } from "./types";
import { getListUsers as apiGetListUsers } from '@entities/User/api/getListUsers';

interface FilterParams {
    filter?: UserFilter;
    order?: UserOrder;
    offset?: number;
    count?: number;
}

export const createUserThunk = createAsyncThunk<User, Pick<User, 'login' | 'firstname' | 'lastname' | 'role'> & { password: string }>(
    'users/createUser',
    async (data, { rejectWithValue }) => {
        try {
            const response = await createUser(data);
            return response.data
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || 'Failed to create user');
        }
    }
);

export const updateUserThunk = createAsyncThunk<User, { id: number; data: Pick<User, 'login' | 'firstname' | 'lastname' | 'role' | 'is_blocked'> & { password: string } }>(
    'users/updateUser',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await updateUser(id, data);
            return response.data
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || 'Failed to update user');
        }
    }
);

export const getListUsersThunk = createAsyncThunk<
    { users: User[]; key: string; total: number },
    FilterParams,
    { rejectValue: string }
>(
    'users/getList',
    async (params, { rejectWithValue }) => {
        const key = JSON.stringify(params);

        try {
            const response = await apiGetListUsers(params.filter, params.order, params.offset, params.count);
            const { data, total } = response;
            return { users: data, key, total };
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to fetch users');
        }
    }
);