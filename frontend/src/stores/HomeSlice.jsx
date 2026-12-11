import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  dropdown: false,
  sign: 'Sign in',
  showModal: false,
  role: 'customer',
  user: null,
  search: '',
};
const HomeSlice = createSlice({
  name: 'HomeSlice',
  initialState,
  reducers: {
    setDropdown: (state, action) => {
      if (action.payload) {
        state.dropdown = false;
        return;
      }
      state.dropdown = !state.dropdown;
    },
    setSign: (state, action) => {
      console.log(action.payload.title);
      state.sign = action.payload.title;
    },
    setShowModal: (state) => {
      state.showModal = !state.showModal;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const {
  setDropdown,
  setSign,
  setShowModal,
  setRole,
  setUser,
  setSearch,
} = HomeSlice.actions;
export default HomeSlice.reducer;
