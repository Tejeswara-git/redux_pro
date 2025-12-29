import { createSlice } from "@reduxjs/toolkit";

const counterslice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      return { ...state, value: state.value + 1 };
    },
  },
});

export const { increment } = counterslice.actions;

export default counterslice.reducer;
