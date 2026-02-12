import { createSlice } from "@reduxjs/toolkit";

// State type
interface ThemeState {
  darkMode: boolean;
}

// Initial state
const initialState: ThemeState = {
  darkMode: false,
};

// Slice
const themeSlice = createSlice({
  name: "theme",
  initialState,

  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
});

// Export action
export const { toggleTheme } = themeSlice.actions;

// Export reducer
export default themeSlice.reducer;
