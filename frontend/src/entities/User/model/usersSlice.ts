// features/users/model/usersSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { User, UserFilter, UserOrder } from '@entities/User/model/types';
import { createUserThunk, getListUsersThunk, updateUserThunk } from './thunks';

interface ListData {
  ids: number[];
  total: number;
}

interface UsersState {
  entities: Record<number, User>;
  lists: Record<string, ListData>;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  entities: {},
  lists: {},
  loading: false,
  error: null,
};

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getListUsersThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getListUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        const { users, key, total } = action.payload;
        users.forEach(u => {
          state.entities[u.id] = u;
        });
        state.lists[key] = {
          ids: users.map(u => u.id),
          total,
        };
      })
      .addCase(getListUsersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch users';
      });

      builder
      .addCase(createUserThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        const user = action.payload;
        state.entities[user.id] = user;
      })
      .addCase(createUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =  'Ошибка при создании пользователя';
      });

    builder
      .addCase(updateUserThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        const user = action.payload;
        state.entities[user.id] = user;
      })
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = 'Ошибка при обновлении пользователя';
      });
  },
});

export const usersReducer = usersSlice.reducer;
