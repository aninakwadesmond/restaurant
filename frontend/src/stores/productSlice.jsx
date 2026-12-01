import { createSlice } from '@reduxjs/toolkit';

const initialState = { currentData: null, orders: null };

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentData: (state, action) => {
      state.currentData = action.payload;
    },
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
  },
});

export const { setCurrentData, setOrders } = productSlice.actions;

export default productSlice.reducer;
