// store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";  // ✅ name it reducer

const store = configureStore({
  reducer: {
    auth: authReducer,  // ✅ clear meaning
  },
});

export default store;
