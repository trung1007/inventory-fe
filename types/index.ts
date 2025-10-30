export interface Product {
  id: string;
  name: string;
  description?: string;
  code: string;
  price: number;
  category: string;
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  capacity: number;
}

export interface Stock {
  id: string;
  productId: string;
  warehouseId: string;
  quantity: number;
  minQuantity: number;
}