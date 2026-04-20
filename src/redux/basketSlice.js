import { createSlice } from "@reduxjs/toolkit";

const basketSlice = createSlice({
  name: "basket",
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload }) {
      const existing = state.items.find(
        (i) => i.id === payload.id && i.serveType === payload.serveType
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...payload, quantity: 1 });
      }
    },
    increaseQuantity(state, { payload }) {
      const item = state.items.find(
        (i) => i.id === payload.id && i.serveType === payload.serveType
      );
      if (item) item.quantity += 1;
    },
    decreaseQuantity(state, { payload }) {
      const item = state.items.find(
        (i) => i.id === payload.id && i.serveType === payload.serveType
      );
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeItem(state, { payload }) {
      state.items = state.items.filter(
        (i) => !(i.id === payload.id && i.serveType === payload.serveType)
      );
    },
    clearBasket(state) {
      state.items = [];
    },
  },
});

export const { addItem, increaseQuantity, decreaseQuantity, removeItem, clearBasket } =
  basketSlice.actions;

export const selectTotalQuantity = (state) =>
  state.basket.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectTotalPrice = (state) =>
  state.basket.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default basketSlice.reducer;
