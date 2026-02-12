"use client";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/themeSlice";
import type { RootState, AppDispatch } from "../store/store";

export default function ThemeRedux() {
  const darkMode = useSelector(
    (state: RootState) => state.theme.darkMode
  );

  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2>Theme Switcher</h2>

      <button onClick={() => dispatch(toggleTheme())}>
        Switch Theme
      </button>

      <p>Current Theme: {darkMode ? "Dark 🌙" : "Light ☀️"}</p>
    </div>
  );
}
