export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Khung chứa form */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-[500px]" >
        {children}
      </div>
    </div>
  );
}
