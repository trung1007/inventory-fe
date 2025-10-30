"use client";

import { Layout } from "antd";
import Sidebar from "@/components/SideBar";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const { Content } = Layout;

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar />
      <Layout className="bg-gray-50">
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: "100%",
            backgroundColor: "#fff",
            borderRadius: 8,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
