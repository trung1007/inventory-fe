import { Product, Stock, Warehouse } from "@/types";

// Sản phẩm mẫu từ productSlice
const baseProducts = [
  { id: "1", name: "iPhone 15 Pro", code: "IP15P-256", category: "Điện thoại", price: 29990000 },
  { id: "2", name: "MacBook Air M3", code: "MBA-M3-13", category: "Laptop", price: 32990000 },
];

// Mở rộng danh sách sản phẩm dựa trên mẫu
const products: Product[] = [
  ...baseProducts,
  ...Array.from({ length: 18 }, (_, i) => ({
    id: `${i + 3}`,
    name: i % 2 === 0 
      ? `iPhone ${14 - (i % 3)} ${["", "Pro", "Pro Max"][i % 3]}`.trim()
      : `MacBook ${["Air", "Pro"][i % 2]} ${["M1", "M2", "M3"][i % 3]}`,
    code: i % 2 === 0 ? `IP${14 - (i % 3)}${["", "P", "PM"][i % 3]}-256` : `MB${["A", "P"][i % 2]}-${["M1", "M2", "M3"][i % 3]}`,
    description: `Mô tả chi tiết cho sản phẩm ${i + 3}`,
    category: i % 2 === 0 ? "Điện thoại" : "Laptop",
    price: i % 2 === 0 ? 
      Math.floor((20000000 + i * 1000000) / 100000) * 100000 : // Giá điện thoại
      Math.floor((30000000 + i * 1500000) / 100000) * 100000   // Giá laptop
  }))];

const warehouses: Warehouse[] = Array.from({ length: 20 }, (_, i) => ({
  id: `w${i + 1}`,
  name: `Kho ${String.fromCharCode(65 + i)}`, // Kho A, Kho B, Kho C,...
  location: [
    "Hà Nội", "TP.HCM", "Đà Nẵng", "Hải Phòng", "Cần Thơ",
    "Biên Hòa", "Nha Trang", "Huế", "Bắc Ninh", "Hải Dương",
    "Vũng Tàu", "Quy Nhơn", "Thái Nguyên", "Vinh", "Long Xuyên",
    "Việt Trì", "Buôn Ma Thuột", "Thái Bình", "Mỹ Tho", "Đà Lạt"
  ][i],
  capacity: Math.floor(Math.random() * 5000) + 5000 // Sức chứa từ 5000-10000
}));

// Tạo stocks với một số sản phẩm có số lượng thấp để test tính năng cảnh báo
const stocks: Stock[] = [];

// Tạo stocks cho mỗi warehouse
warehouses.forEach(warehouse => {
  // Mỗi kho sẽ có 12-15 sản phẩm
  const numProducts = Math.floor(Math.random() * 4) + 12;
  const selectedProducts = [...products]
    .sort(() => Math.random() - 0.5)
    .slice(0, numProducts);

  selectedProducts.forEach(product => {
    // Tính toán số lượng dựa trên loại sản phẩm
    let quantity;
    if (product.category === "Điện thoại") {
      quantity = Math.floor(Math.random() * 50) + 1; // 1-50 cho điện thoại
    } else {
      quantity = Math.floor(Math.random() * 30) + 1; // 1-30 cho laptop
    }

    // Cố tình tạo một số sản phẩm có số lượng thấp để test tính năng cảnh báo
    if (Math.random() < 0.2) { // 20% cơ hội có số lượng thấp
      quantity = Math.floor(Math.random() * 8) + 1; // 1-8 items
    }

    stocks.push({
      id: `s${warehouse.id}${product.id}`,
      productId: product.id,
      warehouseId: warehouse.id,
      quantity,
      minQuantity: product.category === "Điện thoại" ? 10 : 5 // Ngưỡng cảnh báo khác nhau cho từng loại
    });
  });
});

export function useFakeData() {
  return {
    products,
    warehouses,
    stocks,
  };
}