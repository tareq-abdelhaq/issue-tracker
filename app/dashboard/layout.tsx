function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="text-center">
      <p>Dashboard Layout</p>
      {children}
    </div>
  )
}

export default DashboardLayout
