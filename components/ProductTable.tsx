"use client";

import { useSelector } from "react-redux";
import { RootState } from "../store";
import { useFakeApi } from "@/hooks/useFakeApi";
import { Table, Tag, Space, Typography, Input } from "antd";
import { useState } from "react";

const { Title } = Typography;
const { Search } = Input;

export default function ProductTable() {
  const products = useSelector((state: RootState) => state.product.products);
  const { data, isLoading } = useFakeApi("products", products);

  const [searchText, setSearchText] = useState("");

  const filteredData = data?.filter((item: any) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      key: "id",
      width: 70,
      align: "center" as const,
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: "CODE",
      dataIndex: "code",
      key: "code",
      render: (code: string) => <Tag color="blue">{code}</Tag>,
    },
    {
      title: "Danh mục",
      dataIndex: "category",
      key: "category",
      render: (category: string) => (
        <Tag color="green">{category.toUpperCase()}</Tag>
      ),
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      align: "right" as const,
      render: (price: number) => (
        <span className="font-medium text-gray-800">
          {price.toLocaleString()} ₫
        </span>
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
          📦 Danh sách sản phẩm
        </Title>
        <Search
          placeholder="Tìm kiếm sản phẩm..."
          onSearch={(value) => setSearchText(value)}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 250 }}
          allowClear
        />
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        loading={isLoading}
        pagination={{ pageSize: 5 }}
        bordered
        rowKey="id"
      />
    </div>
  );
}
