"use client";

import { Button, Input, Typography, Divider } from "antd";
import { GoogleOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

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

  // Xử lý khi người dùng nhấn nút "Đăng nhập"
  const onSubmit = async (data: LoginFormData) => {
    console.log("Dữ liệu đăng nhập:", data);
    // TODO: Gọi API đăng nhập thật ở đây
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
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="relative mt-1">
              <UserOutlined className="absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Nhập email của bạn"
                className="pl-9 rounded-lg"
                {...register("email", {
                  required: "Vui lòng nhập email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email không hợp lệ",
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Mật khẩu */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mật khẩu
            </label>
            <div className="relative mt-1">
              <LockOutlined className="absolute left-3 top-3 text-gray-400" />
              <Input.Password
                placeholder="Nhập mật khẩu"
                className="pl-9 rounded-lg"
                {...register("password", {
                  required: "Vui lòng nhập mật khẩu",
                  minLength: { value: 6, message: "Tối thiểu 6 ký tự" },
                })}
              />
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Nút đăng nhập */}
          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
            className="w-full rounded-lg bg-blue-500 hover:bg-blue-600"
          >
            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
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
