import { configureStore } from '@reduxjs/toolkit';
import electronicReducer from './ElectronicSlice';

const store = configureStore({
  reducer: {
    Electronics: electronicReducer,
  },
});

export default store;