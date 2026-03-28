import { configureStore, createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../lib/api';

type AuthState = {
  user: any | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = { user: null, loading: false, error: null };

export const fetchSession = createAsyncThunk('auth/fetchSession', async () => {
  const { data } = await api.get('/auth/session');
  return data.data.user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth(state) {
      state.user = null;
      state.error = null;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(fetchSession.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchSession.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchSession.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.error.message || 'Failed to fetch session';
      });
  }
});

export const { clearAuth } = authSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
