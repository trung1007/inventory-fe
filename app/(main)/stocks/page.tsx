import StockTable from "@/components/StockTable";

export default function ProductsPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">Quản lý sản phẩm</h1>
      <StockTable />
    </main>
  );
}
