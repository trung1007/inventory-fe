"use client";

import { useFakeApi } from "@/hooks/useFakeApi";
import { Table, Tag, Typography, Space, Button } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../store";

const { Title } = Typography;

export default function WarehouseTable() {
  const warehouses = useSelector((state: RootState) => state.warehouse.warehouses);
  const { data, isLoading } = useFakeApi("warehouses", warehouses);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      align: "center" as const,
      width: 70,
    },
    {
      title: "Tên kho",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: "Địa chỉ",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Người phụ trách",
      dataIndex: "manager",
      key: "manager",
      render: (manager: string) => <Tag color="blue">{manager}</Tag>,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "active" ? (
          <Tag color="green">Đang hoạt động</Tag>
        ) : (
          <Tag color="red">Ngừng hoạt động</Tag>
        ),
    },
    {
      title: "Thao tác",
      key: "action",
      align: "center" as const,
      render: () => (
        <Space>
          <a className="text-blue-500 hover:underline">Sửa</a>
          <a className="text-red-500 hover:underline">Xoá</a>
        </Space>
      ),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <Title level={4} className="!mb-0">
          🏬 Danh sách kho hàng
        </Title>
        <Button type="primary">+ Thêm kho</Button>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={{ pageSize: 5 }}
        bordered
        rowKey="id"
      />
    </div>
  );
}
