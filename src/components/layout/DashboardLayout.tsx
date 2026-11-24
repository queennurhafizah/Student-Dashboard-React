import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setCollapsed(true);
    }
  }, []);

  return (
    <div className={`layout ${collapsed ? "is-collapesed" : ""}`}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      <div className="sidebar-backdrop" onClick={() => setCollapsed(true)}/>

      <main className="content">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}
