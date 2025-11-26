import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./slice/userSlice";
import listingsReducer from "./slice/listingsSlice";
import authReducer from "./slice/authSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    listings: listingsReducer,
    auth: authReducer,
  },
});

export default store;
