import { createSlice } from "@reduxjs/toolkit";

const subslice = createSlice({
  name: "newsub",
  initialState: {
    users: [],
  },

  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
  },
});

export const { addUser } = subslice.actions;

export default subslice.reducer;
