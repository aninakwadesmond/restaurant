import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentData: null,
  orders: null,
  ownerSlots: [],
  ordersDetails: null,
  orderInfo: {},
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentData: (state, action) => {
      state.currentData = action.payload;
    },
    setOrdersDetails: (state, action) => {
      state.ordersDetails = action.payload;
    },
    setOrders: (state, action) => {
      state.orders = action.payload;
    },

    setOwnerSlots: (state, action) => {
      if (state.ownerSlots.includes(action.payload)) {
        state.ownerSlots = [...state.ownerSlots].filter(
          (slot) => slot !== action.payload,
        );

        return;
      }
      state.ownerSlots = [...state.ownerSlots, action.payload];
    },
    setOrderInfo: (state, action) => {
      state.orderInfo = action.payload;
    },
  },
});
export const {
  setCurrentData,
  setOrders,
  setOwnerSlots,
  setOrdersDetails,
  setOrderInfo,
} = productSlice.actions;

export default productSlice.reducer;
