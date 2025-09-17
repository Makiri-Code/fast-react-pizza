import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  //   cart: [],
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart(state, action) {
      // action.payload === itemObj
      state.cart.push(action.payload);
    },
    deleteItemFromCart(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    increaseItemQty(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseItemQty(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;
      item.quantity === 0 &&
        cartSlice.caseReducers.deleteItemFromCart(state, action);
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  addItemToCart,
  deleteItemFromCart,
  increaseItemQty,
  decreaseItemQty,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCartQuantity = (store) =>
  store.cart.cart.reduce((acc, item) => item.quantity + acc, 0);

export const getCartTotalPrice = (store) =>
  store.cart.cart.reduce((acc, item) => item.totalPrice + acc, 0);

export const getCart = (store) => store.cart.cart;

export const getCurrentCartById = (id) => (store) => {
  return store.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;
};
