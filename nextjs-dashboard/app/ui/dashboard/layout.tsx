export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-gray-100">Sidebar</div>
      <div className="flex-grow p-6">{children}</div>
    </div>
  );
}
