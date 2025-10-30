import WarehouseTable from "@/components/WarehouseTable";

export default function ProductsPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">Quản lý kho hàng</h1>
      <WarehouseTable />
    </main>
  );
}
