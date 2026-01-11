import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import informationReducer from "./informationSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    information: informationReducer,
  },
});
