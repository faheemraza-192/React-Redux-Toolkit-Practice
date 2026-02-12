import { configureStore } from "@reduxjs/toolkit";

// Import reducer
import counterReducer from "./counterSlice";

import themeReducer from "./themeSlice"; 

import authReducer from "./authSlice";

// 1️⃣ Create store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
     theme: themeReducer, 
     auth: authReducer,
  },
});

// 2️⃣ Types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;