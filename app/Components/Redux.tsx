"use client";

import { useSelector, useDispatch } from "react-redux";

// Actions
import { increment, decrement } from "../store/counterSlice";

// Types
import type { RootState, AppDispatch } from "../store/store";

export default function Redux() {
  // 1️⃣ Read state
  const count = useSelector((state: RootState) => state.counter.value);

  // 2️⃣ Dispatch actions
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2>Redux Counter</h2>

      <button onClick={() => dispatch(increment())}>+</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => dispatch(decrement())}>-</button>

    </div>
  );
}
