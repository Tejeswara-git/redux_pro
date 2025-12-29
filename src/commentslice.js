import { createSlice } from "@reduxjs/toolkit";

const commentslice = createSlice({
  name: "newcomment",
  initialState: {
    comment: [],
  },

  reducers: {
    addComment: (state, action) => {
      state.comment.push(action.payload);
    },
  },
});
export const { addComment } = commentslice.actions;

export default commentslice.reducer;
