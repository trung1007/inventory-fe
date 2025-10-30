import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import warehouseReducer from "./wareHouseSlice";
import stockReducer from "./stockSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    warehouse: warehouseReducer,
    stock: stockReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
