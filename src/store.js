import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterslice";
import commentsReducer from "./commentslice";
import subReducer from "./subslice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    newcomment: commentsReducer,
    newsub: subReducer,
  },
});
