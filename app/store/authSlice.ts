import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Type for login state
interface AuthState {
  user: { email: string } | null;
  isLoggedIn: boolean;
}

// Initial state
const initialState: AuthState = {
  user: null,
  isLoggedIn: false,
};

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string }>) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

// Export actions
export const { login, logout } = authSlice.actions;

// Export reducer
export default authSlice.reducer;
