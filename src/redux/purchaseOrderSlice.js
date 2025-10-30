import { createSlice,nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [
    // { sno: 1, name: 'Tripti', quantity: 50 },
    
  ],
};

const purchaseOrderSlice = createSlice({
  name: 'purchaseOrder',
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
     deleteItem: (state, action) => {
      state.items = state.items.filter((item) => item.sno !== action.payload);
    },
    updateItem: (state, action) => {
      const { sno, name, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.sno === sno);
      if (existingItem) {
        existingItem.name = name;
        existingItem.quantity = quantity;
      }
    },
  },
});

export const { addItem, deleteItem, updateItem } = purchaseOrderSlice.actions;
export default purchaseOrderSlice.reducer;
