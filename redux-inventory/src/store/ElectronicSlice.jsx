import { createSlice } from '@reduxjs/toolkit';

const electronicSlice = createSlice({
  name: 'Electronics',
  initialState: {
    items: ['Laptop', 'AC', 'Fridge'],
  },
  reducers: {
    increment: (state, action) => {
      state.items.push(action.payload);
    },
    decrement: (state) => {
      state.items.pop();
    },
  },
});

export const { increment, decrement } = electronicSlice.actions;
export default electronicSlice.reducer;