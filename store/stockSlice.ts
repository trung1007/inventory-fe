import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  inventory: [
    {
      id: 1,
      productId: 1,
      productName: "Điện thoại iPhone 15",
      warehouseId: 1,
      warehouseName: "Kho Hà Nội",
      quantity: 20,
      updatedAt: "2025-10-29T10:00:00",
    },
    {
      id: 2,
      productId: 2,
      productName: "Laptop Asus ZenBook",
      warehouseId: 2,
      warehouseName: "Kho Hồ Chí Minh",
      quantity: 4,
      updatedAt: "2025-10-27T15:30:00",
    },
    {
      id: 3,
      productId: 3,
      productName: "Tai nghe Sony WH-1000XM5",
      warehouseId: 1,
      warehouseName: "Kho Hà Nội",
      quantity: 0,
      updatedAt: "2025-10-28T08:45:00",
    },
  ],
};

const stockSlice = createSlice({
  name: "stock",
  initialState,
  reducers: {},
});

export default stockSlice.reducer;
