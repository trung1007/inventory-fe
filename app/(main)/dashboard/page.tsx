"use client";

import { Card } from "@/components/common/Card";
import { Product, Stock, Warehouse } from "@/types";
import { Bar, Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

// Sample data
const products: Product[] = [
    { id: "1", name: "iPhone 15 Pro", code: "IP15P-256", category: "Điện thoại", price: 29990000, description: "iPhone 15 Pro 256GB" },
    { id: "2", name: "MacBook Air M3", code: "MBA-M3-13", category: "Laptop", price: 32990000, description: "MacBook Air M3 13 inch" },
    { id: "3", name: "iPhone 14", code: "IP14-256", category: "Điện thoại", price: 22990000, description: "iPhone 14 256GB" },
    { id: "4", name: "MacBook Pro M2", code: "MBP-M2-14", category: "Laptop", price: 35990000, description: "MacBook Pro M2 14 inch" },
    { id: "5", name: "iPhone 14 Pro Max", code: "IP14PM-256", category: "Điện thoại", price: 27990000, description: "iPhone 14 Pro Max 256GB" },
    { id: "6", name: "MacBook Air M1", code: "MBA-M1-13", category: "Laptop", price: 22990000, description: "MacBook Air M1 13 inch" },
    { id: "7", name: "iPhone 13", code: "IP13-256", category: "Điện thoại", price: 19990000, description: "iPhone 13 256GB" },
    { id: "8", name: "MacBook Pro M3", code: "MBP-M3-16", category: "Laptop", price: 42990000, description: "MacBook Pro M3 16 inch" },
    { id: "9", name: "iPhone 13 Pro", code: "IP13P-256", category: "Điện thoại", price: 24990000, description: "iPhone 13 Pro 256GB" },
    { id: "10", name: "MacBook Air M2", code: "MBA-M2-13", category: "Laptop", price: 29990000, description: "MacBook Air M2 13 inch" },
];

const warehouses: Warehouse[] = [
    { id: "w1", name: "Kho Hà Nội", location: "Hà Nội", capacity: 5000 },
    { id: "w2", name: "Kho HCM", location: "TP.HCM", capacity: 8000 },
    { id: "w3", name: "Kho Đà Nẵng", location: "Đà Nẵng", capacity: 3000 },
    { id: "w4", name: "Kho Cần Thơ", location: "Cần Thơ", capacity: 2000 },
    { id: "w5", name: "Kho Hải Phòng", location: "Hải Phòng", capacity: 2500 },
];

const stocks: Stock[] = [
    // Kho Hà Nội
    { id: "s1", productId: "1", warehouseId: "w1", quantity: 5, minQuantity: 10 },
    { id: "s2", productId: "2", warehouseId: "w1", quantity: 15, minQuantity: 5 },
    { id: "s3", productId: "3", warehouseId: "w1", quantity: 8, minQuantity: 10 },
    // Kho HCM
    { id: "s4", productId: "1", warehouseId: "w2", quantity: 20, minQuantity: 10 },
    { id: "s5", productId: "2", warehouseId: "w2", quantity: 4, minQuantity: 5 },
    { id: "s6", productId: "4", warehouseId: "w2", quantity: 12, minQuantity: 5 },
    // Kho Đà Nẵng
    { id: "s7", productId: "5", warehouseId: "w3", quantity: 3, minQuantity: 10 },
    { id: "s8", productId: "6", warehouseId: "w3", quantity: 7, minQuantity: 5 },
    // Kho Cần Thơ
    { id: "s9", productId: "7", warehouseId: "w4", quantity: 6, minQuantity: 10 },
    { id: "s10", productId: "8", warehouseId: "w4", quantity: 9, minQuantity: 5 },
    // Kho Hải Phòng
    { id: "s11", productId: "9", warehouseId: "w5", quantity: 2, minQuantity: 10 },
    { id: "s12", productId: "10", warehouseId: "w5", quantity: 18, minQuantity: 5 },
];

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

export default function DashboardPage() {
    // Data is now defined directly in the component

    // Calculate total statistics
    const totalProducts = products.length;
    const totalWarehouses = warehouses.length;
    const totalStock = stocks.reduce((acc: number, stock: Stock) => acc + stock.quantity, 0);

    // Prepare data for warehouse stock chart
    const warehouseStockData = {
        labels: warehouses.map((wh: Warehouse) => wh.name),
        datasets: [
            {
                label: "Tổng số hàng tồn kho",
                data: warehouses.map((wh: Warehouse) => {
                    return stocks
                        .filter((stock: Stock) => stock.warehouseId === wh.id)
                        .reduce((acc: number, stock: Stock) => acc + stock.quantity, 0);
                }),
                backgroundColor: "rgba(53, 162, 235, 0.5)",
            },
        ],
    };

    // Get low stock products (less than 10 items)
    const lowStockProducts = stocks
        .filter((stock: Stock) => stock.quantity < 10)
        .slice(0, 5)
        .map((stock: Stock) => ({
            productName: products.find((p: Product) => p.id === stock.productId)?.name,
            warehouseName: warehouses.find((w: Warehouse) => w.id === stock.warehouseId)?.name,
            quantity: stock.quantity,
        }));

    // Prepare data for product category distribution pie chart
    const categoryData = {
        labels: ["Điện thoại", "Laptop"],
        datasets: [
            {
                label: "Số lượng tồn kho",
                data: [
                    stocks
                        .filter(stock =>
                            products.find(p => p.id === stock.productId)?.category === "Điện thoại"
                        )
                        .reduce((acc, stock) => acc + stock.quantity, 0),
                    stocks
                        .filter(stock =>
                            products.find(p => p.id === stock.productId)?.category === "Laptop"
                        )
                        .reduce((acc, stock) => acc + stock.quantity, 0),
                ],
                backgroundColor: [
                    "rgba(255, 99, 132, 0.5)",
                    "rgba(53, 162, 235, 0.5)",
                ],
            },
        ],
    };

    return (
        <main className="p-10">
            <h1 className="text-2xl font-bold mb-6">Bảng Thống kê</h1>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-600">Tổng sản phẩm</h3>
                        <p className="text-3xl font-bold text-blue-600">{totalProducts}</p>
                    </div>
                </Card>
                <Card>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-600">Tổng kho hàng</h3>
                        <p className="text-3xl font-bold text-green-600">{totalWarehouses}</p>
                    </div>
                </Card>
                <Card>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-600">Tổng hàng tồn</h3>
                        <p className="text-3xl font-bold text-purple-600">{totalStock}</p>
                    </div>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card>
                    <h3 className="text-lg font-semibold mb-4">Tồn kho theo kho hàng</h3>
                    <Bar
                        data={warehouseStockData}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    position: "top" as const,
                                },
                            },
                        }}
                    />
                </Card>

                <Card>
                    <h3 className="text-lg font-semibold mb-4">Tỷ lệ tồn kho theo loại sản phẩm</h3>
                    <Pie
                        data={categoryData}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    position: "top" as const,
                                },
                            },
                        }}
                    />
                </Card>
            </div>

            <Card>
                <h3 className="text-lg font-semibold mb-4">Sản phẩm sắp hết hàng</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gray-50">
                                <th className="px-4 py-2 text-left">Sản phẩm</th>
                                <th className="px-4 py-2 text-left">Kho hàng</th>
                                <th className="px-4 py-2 text-left">Số lượng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {lowStockProducts?.map((item: any, index: number) => (
                                <tr key={index} className="border-t">
                                    <td className="px-4 py-2">{item.productName}</td>
                                    <td className="px-4 py-2">{item.warehouseName}</td>
                                    <td className="px-4 py-2 text-red-600 font-semibold">
                                        {item.quantity}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

        </main>
    );
}