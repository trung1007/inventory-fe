"use client";

import { useFakeApi } from "@/hooks/useFakeApi";
import { Table, Tag, Typography, Space, Button } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import dayjs from "dayjs";

const { Title } = Typography;

export default function StockTable() {
  const stocks = useSelector((state: RootState) => state.stock.inventory);
  const { data, isLoading } = useFakeApi("stocks", stocks);

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      key: "id",
      align: "center" as const,
      width: 70,
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "productName",
      key: "productName",
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: "Kho hàng",
      dataIndex: "warehouseName",
      key: "warehouseName",
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Tồn kho",
      dataIndex: "quantity",
      key: "quantity",
      align: "center" as const,
      render: (q: number) => {
        if (q === 0) return <Tag color="red">Hết hàng</Tag>;
        if (q <= 5) return <Tag color="orange">Sắp hết ({q})</Tag>;
        return <Tag color="green">{q} sản phẩm</Tag>;
      },
    },
    {
      title: "Cập nhật gần nhất",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (date: string) =>
        dayjs(date).isValid() ? dayjs(date).format("DD/MM/YYYY HH:mm") : "-",
    },
    {
      title: "Thao tác",
      key: "action",
      align: "center" as const,
      render: () => (
        <Space>
          <Button size="small" type="link">
            Nhập hàng
          </Button>
          <Button size="small" type="link" danger>
            Xuất hàng
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <Title level={4} className="!mb-0">
          📦 Quản lý tồn kho
        </Title>
        <Button type="primary">+ Cập nhật tồn kho</Button>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={{ pageSize: 7 }}
        bordered
        rowKey="id"
      />
    </div>
  );
}
