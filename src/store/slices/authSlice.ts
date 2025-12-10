import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
  username?: string;
}

const initialState: AuthState = { isAuthenticated: false };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state: any, action: PayloadAction<{ username: string }>) {
      state.isAuthenticated = true;
      state.username = action.payload.username;
    },
    logout(state: any) {
      state.isAuthenticated = false;
      state.username = undefined;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
