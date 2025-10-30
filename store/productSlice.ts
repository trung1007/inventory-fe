import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    { id: 1, name: "iPhone 15 Pro", code: "IP15P-256", category: "Điện thoại", price: 29990000 },
    { id: 2, name: "MacBook Air M3", code: "MBA-M3-13", category: "Laptop", price: 32990000 },
  ],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
});

export default productSlice.reducer;
