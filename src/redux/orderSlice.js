import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "orderSlice",
  initialState: {
    orders: JSON.parse(localStorage.getItem("orders")) || [],
  },
  reducers: {
    createOrder: (state, action) => {
      // action = {payload:{name:'',email:''}}
      state.orders.push(action.payload);
      localStorage.setItem("orders", JSON.stringify(state.orders));
    },
    editProduct: (state, action) => {
      // action = {payload:{name:'',email:''}}

      const productIndex = state.products.findIndex(
        (pr) => pr.id === action.payload.id,
      );

      if (productIndex !== -1) {
        state.products[productIndex] = action.payload;
        localStorage.setItem("products", JSON.stringify(state.products));
      }
    },

    deleteProduct: (state, action) => {
      // action = {payload:23232}

      const productIndex = state.products.findIndex(
        (pr) => pr.id === action.payload,
      );

      if (productIndex !== -1) {
        state.products.splice(productIndex, 1);
        localStorage.setItem("products", JSON.stringify(state.products));
      }
    },

    addToCart: (state, action) => {
      // action = {payload:{name:'',email:''}}
      const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (cartItemIndex !== -1) {
        state.cartItems[cartItemIndex].quantity++;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    incrementItemQuantity: (state, action) => {
      // action = {payload:56565}
      const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload,
      );

      if (cartItemIndex !== -1) {
        state.cartItems[cartItemIndex].quantity++;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    decrementItemQuantity: (state, action) => {
      // action = {payload:56565}
      const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload,
      );

      if (cartItemIndex !== -1) {
        state.cartItems[cartItemIndex].quantity--;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },
  },
});

// userRegister({name:'',email:''})

export const { createOrder } = orderSlice.actions;
export default orderSlice.reducer;
