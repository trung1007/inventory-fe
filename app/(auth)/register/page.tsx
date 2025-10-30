"use client";

import { Button, Input, Typography, Divider } from "antd";
import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

const { Title, Text } = Typography;

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>();

  const onSubmit = async (data: RegisterFormData) => {
    console.log("Dữ liệu đăng ký:", data);
    // TODO: Gọi API đăng ký thật ở đây
  };

  const password = watch("password");

  return (
    <div className="flex flex-col items-center justify-center bg-white w-full">
      <div className="text-center mb-6 w-full">
        <Title level={3}>Tạo tài khoản mới</Title>
        <Text type="secondary">Điền thông tin để đăng ký</Text>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full">
        {/* Họ và tên */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Họ và tên
          </label>
          <div className="relative mt-1">
            <UserOutlined className="absolute left-3 top-3 text-gray-400" />
            <Input
              placeholder="Nhập họ và tên"
              className="pl-9 rounded-lg"
              {...register("name", { required: "Vui lòng nhập họ và tên" })}
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <div className="relative mt-1">
            <MailOutlined className="absolute left-3 top-3 text-gray-400" />
            <Input
              placeholder="Nhập email"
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

        {/* Xác nhận mật khẩu */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Xác nhận mật khẩu
          </label>
          <div className="relative mt-1">
            <LockOutlined className="absolute left-3 top-3 text-gray-400" />
            <Input.Password
              placeholder="Nhập lại mật khẩu"
              className="pl-9 rounded-lg"
              {...register("confirmPassword", {
                required: "Vui lòng nhập lại mật khẩu",
                validate: (value) =>
                  value === password || "Mật khẩu không khớp",
              })}
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Nút đăng ký */}
        <Button
          type="primary"
          htmlType="submit"
          loading={isSubmitting}
          className="w-full rounded-lg bg-blue-500 hover:bg-blue-600"
        >
          {isSubmitting ? "Đang xử lý..." : "Đăng ký"}
        </Button>
      </form>

      <Divider>hoặc</Divider>

      <div className="text-center w-full">
        <Text>
          Đã có tài khoản?{" "}
          <button
            className="text-blue-500 hover:underline"
            onClick={() => router.push("/login")}
          >
            Quay lại đăng nhập
          </button>
        </Text>
      </div>
    </div>
  );
}
