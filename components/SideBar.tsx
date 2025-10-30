"use client";

import { Layout, Menu } from "antd";
import {
  AppstoreOutlined,
  HomeOutlined,
  ShopOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

const { Sider } = Layout;

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
     {
      key: "/dashboard",
      icon: <AppstoreOutlined />,
      label: "Thống kê",
    },
    {
      key: "/products",
      icon: <AppstoreOutlined />,
      label: "Sản phẩm",
    },
    {
      key: "/warehouse",
      icon: <ShopOutlined />,
      label: "Kho hàng",
    },
    {
      key: "/stocks",
      icon: <DatabaseOutlined />,
      label: "Tồn kho",
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
      width={220}
      className="h-screen bg-white shadow-lg"
      theme="light"
    >
      <div className="flex items-center justify-center h-16 border-b mb-2">
        <h2 className="text-lg font-bold text-blue-600">
          {collapsed ? "Kho" : "📦 Quản lý kho"}
        </h2>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[pathname]}
        items={menuItems}
        onClick={({ key }) => router.push(key)}
        style={{ height: "100%", borderRight: 0 }}
      />
    </Sider>
  );
}
