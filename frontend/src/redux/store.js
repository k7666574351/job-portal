import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice.js"
import jobSlice from "./jobSlice.js"
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { REHYDRATE } from 'redux-persist'

const store = configureStore({
  reducer:{
    auth:authSlice,
    job:jobSlice
  }
});
export default store;
