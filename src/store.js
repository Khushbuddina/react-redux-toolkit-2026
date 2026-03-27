import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Slice/counterSlice";
import todoSlice from "./Slice/todoSlice";
import noteSlice from "./Slice/noteSlice";
import cartReducer from "./Slice/cartSlice";
import productReducer from "./Slice/productSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoSlice,
    notes: noteSlice,
    cart: cartReducer,
    products: productReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("notes", JSON.stringify(state.notes.notes));
});
