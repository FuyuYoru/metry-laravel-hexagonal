import { User } from '@entities/User/model/types';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { signIn } from '../api/signIn';
import { signOut } from '../api/signOut';

interface AuthState {
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: null,
  user: null,
  loading: false,
  error: null,
};

// Тип результата login
interface LoginResponse {
  token: string;
  user: User;
}

export const login = createAsyncThunk<LoginResponse, { login: string; password: string }, { rejectValue: string }>(
  'auth/login',
  async ({ login, password }, { rejectWithValue }) => {
    try {
      const data = await signIn(login, password);
      // можно сохранять токен сразу в localStorage
      localStorage.setItem('token', data.token);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  await signOut();
  localStorage.removeItem('token');
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.loading = false;
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logout.fulfilled, state => {
        state.token = null;
        state.user = null;
        state.error = null;
      });
  },
});

export const { setAuth, clearAuth, setLoading } = authSlice.actions;
export const authReducer = authSlice.reducer;
