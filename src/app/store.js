

import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./features/user/userSlice.jsx"

const store = configureStore({
      
  reducer:{
        users:userReducer
  }
     
})

export default store;
