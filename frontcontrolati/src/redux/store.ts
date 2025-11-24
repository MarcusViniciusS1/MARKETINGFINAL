import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import campanhaReducer from "./campanhaSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    campanhas: campanhaReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;