"use client";

import { Button, Input, Typography, Divider, message } from "antd";
import { GoogleOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import BaseInput from "@/components/common/BaseInput";

const { Title, Text } = Typography;

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.replace("/products");
  }, [router]);

  const onSubmit = async (data: LoginFormData) => {
    console.log("Dữ liệu đăng nhập:", data);
    if (data.email === "admin@gmail.com" && data.password === "123456") {
      localStorage.setItem("token", "fake_jwt_token");
      message.success("Đăng nhập thành công!");
      router.push("/products");
    } else {
      message.error("Sai email hoặc mật khẩu! (gợi ý: admin@gmail.com / 123456)");
    }
  };

  // Xử lý khi người dùng nhấn nút "Đăng nhập bằng Google"
  const handleGoogleLogin = async () => {
    console.log("Chuyển hướng sang đăng nhập bằng Google...");
    // TODO: Tích hợp đăng nhập Google qua next-auth hoặc firebase
  };

  return (
    <div className="flex items-center justify-center bg-white w-full">
      <div className="w-full">
        <div className="text-center mb-6">
          <Title level={3}>Chào mừng bạn trở lại</Title>
          <Text type="secondary">Đăng nhập vào tài khoản của bạn</Text>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* Email */}
          <BaseInput
            label="Email"
            id="email"
            placeholder="Email"
            error={errors.email?.message}
            {...register("email", { required: "Vui lòng nhập email" })}
          />
          {/* Mật khẩu */}
          <BaseInput
            label="Mật khẩu"
            id="password"
            placeholder="Mật khẩu"
            type="password"
            error={errors.password?.message}
            {...register("password", { required: "Vui lòng nhập mật khẩu" })}
          />

          {/* Nút đăng nhập */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white font-bold py-3 rounded-full hover:bg-blue-400 transition-all"
          >
            {/* {isSubmitting && <Spin size="small" />} */}
            {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <Divider>hoặc</Divider>

        {/* Đăng nhập bằng Google */}
        <Button
          icon={<GoogleOutlined />}
          className="w-full rounded-lg border-gray-300"
          onClick={handleGoogleLogin}
        >
          Đăng nhập bằng Google
        </Button>

        <div className="text-center mt-4">
          <Text>
            Chưa có tài khoản?{" "}
            <button
              className="text-blue-500 hover:underline"
              onClick={() => router.push("/register")}
            >
              Đăng ký ngay
            </button>
          </Text>
        </div>
      </div>
    </div>
  );
}
