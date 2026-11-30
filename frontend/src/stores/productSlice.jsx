import { createSlice } from '@reduxjs/toolkit';

const initialState = { currentData: null };

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentData: (state, action) => {
      state.currentData = action.payload;
    },
  },
});

export const { setCurrentData } = productSlice.actions;

export default productSlice.reducer;
