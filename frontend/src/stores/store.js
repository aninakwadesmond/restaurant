import { configureStore } from '@reduxjs/toolkit';
import HomeSliceReducer from './HomeSlice';
import productSliceReducer from './productSlice';

const store = configureStore({
  reducer: { home: HomeSliceReducer, product: productSliceReducer },
});

export default store;
