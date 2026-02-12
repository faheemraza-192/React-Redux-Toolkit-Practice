import { configureStore } from "@reduxjs/toolkit";

// Import reducer
import counterReducer from "./counterSlice";

import themeReducer from "./themeSlice"; 


// 1️⃣ Create store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
     theme: themeReducer, 
  },
});

// 2️⃣ Types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;