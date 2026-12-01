import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Breadcrumb from "./Breadcrumb";
import "./MainLayout.css";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleCollapse = () => setIsCollapsed((prev) => !prev);

  return (
    <div className={`app-layout ${isCollapsed ? "sidebar-is-collapsed" : ""}`}>
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
        onClose={closeSidebar}
      />

      <div className="main-wrapper">
        <Navbar onMenuClick={openSidebar} />

        <main className="main-content">
          <Breadcrumb />
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
