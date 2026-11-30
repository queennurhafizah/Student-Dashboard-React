import { NavLink, useNavigate } from "react-router-dom";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import Button from "@mui/material/Button";
import { useAuth } from "@/context/AuthProvider";

const mainMenu = [
  { label: "Dashboard", href: "/", icon: <DashboardOutlinedIcon /> },
  { label: "Data Siswa", href: "/students", icon: <PeopleOutlinedIcon /> },
  { label: "Pengaturan", href: "/settings", icon: <SettingsOutlinedIcon /> },
];

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">Student Dashboard</div>
        <button
          className="sidebar-toggle"
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Buka sidebar" : "Tutup sidebar"}
        >
          {collapsed ? <MenuIcon fontSize="small" /> : <ChevronLeftIcon fontSize="small" />}
        </button>
      </div>

      <nav className="sidebar-menu">
        {mainMenu.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            title={item.label}
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
          >
            {item.icon}
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <Button
          fullWidth
          onClick={handleLogout}
          startIcon={<LogoutIcon />}
          className="sidebar-logout-btn"
          title="Logout"
        >
          <span className="sidebar-label">Logout</span>
        </Button>
      </div>
    </aside>
  );
}