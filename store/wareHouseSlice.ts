import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  warehouses: [
    {
      id: 1,
      name: "Kho Hà Nội",
      location: "Số 123 Trần Duy Hưng, Cầu Giấy, Hà Nội",
      manager: "Nguyễn Văn A",
      status: "active",
    },
    {
      id: 2,
      name: "Kho Hồ Chí Minh",
      location: "456 Nguyễn Thị Minh Khai, Quận 3, TP.HCM",
      manager: "Trần Thị B",
      status: "inactive",
    },
    {
      id: 3,
      name: "Kho Đà Nẵng",
      location: "789 Nguyễn Văn Linh, Hải Châu, Đà Nẵng",
      manager: "Lê Văn C",
      status: "active",
    },
  ],
};

const warehouseSlice = createSlice({
  name: "warehouse",
  initialState,
  reducers: {},
});

export default warehouseSlice.reducer;
