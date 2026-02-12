import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// 1️⃣ Define state shape
interface CounterState {
  value: number;
}

// 2️⃣ Initial state
const initialState: CounterState = {
  value: 0,
};


// 3️⃣ Create slice
const counterSlice = createSlice({
  name: "counter",
  initialState,

  reducers: {
    increment: (state) => {
      state.value += 1;
    },

    decrement: (state) => {
      state.value -= 1;
    },

    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// 4️⃣ Export actions
export const { increment, decrement, incrementByAmount } =
  counterSlice.actions;

// 5️⃣ Export reducer
export default counterSlice.reducer;