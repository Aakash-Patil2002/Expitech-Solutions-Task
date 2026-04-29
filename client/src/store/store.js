import { configureStore } from "@reduxjs/toolkit";
import smsReducer from './smsSlice';

const store = configureStore({
  reducer: {
    sms: smsReducer,
  },
});

export default store;
