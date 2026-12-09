import { NavLink, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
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

  const isOverlay = { xs: !collapsed, sm: false };

  return (
    <Box
      component="aside"
      sx={{
        gridColumn: 1,
        gridRow: 1,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        height: "100vh",
        width: "100%",
        minWidth: 0,
        position: { xs: collapsed ? "sticky" : "fixed", sm: "sticky" },
        top: 0,
        left: 0,
        zIndex: { xs: collapsed ? 1 : 50, sm: 1 },
        ...(isOverlay.xs && { width: 240 }),
        px: collapsed ? 1 : 2,
        py: 2.5,
        bgcolor: "#ffffff",
        color: "#334155",
        borderRadius: "0 24px 24px 0",
        boxShadow: {
          xs: collapsed
            ? "4px 0 24px rgba(15, 23, 42, 0.04)"
            : "8px 0 32px rgba(15, 23, 42, 0.12)",
          sm: "4px 0 24px rgba(15, 23, 42, 0.04)",
        },
        overflow: "hidden",
        transition: "padding 0.25s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          gap: 1,
          minWidth: 0,
          minHeight: 32,
          mb: collapsed ? 3 : 4,
          px: collapsed ? 0 : 0.5,
        }}
      >
        <Typography
          sx={{
            display: collapsed ? "none" : "block",
            minWidth: 0,
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontSize: { xs: 16, md: 18 },
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#4f46e5",
            whiteSpace: "nowrap",
          }}
        >
          Student Dashboard
        </Typography>
        <IconButton
          size="small"
          onClick={onToggle}
          aria-label={collapsed ? "Buka sidebar" : "Tutup sidebar"}
          sx={{
            flexShrink: 0,
            width: 32,
            height: 32,
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            bgcolor: "#ffffff",
            color: "#64748b",
            "&:hover": { bgcolor: "#f1f5f9" },
          }}
        >
          {collapsed ? (
            <MenuIcon fontSize="small" />
          ) : (
            <ChevronLeftIcon fontSize="small" />
          )}
        </IconButton>
      </Box>

      <Box
        component="nav"
        sx={{ display: "flex", flexDirection: "column", gap: 0.75, minWidth: 0 }}
      >
        {mainMenu.map((item) => (
          <Box
            key={item.href}
            component={NavLink}
            to={item.href}
            end={item.href === "/"}
            title={item.label}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "flex-start",
              gap: 1.5,
              px: collapsed ? 0 : 2,
              py: 1.5,
              borderRadius: "12px",
              color: "#64748b",
              textDecoration: "none",
              fontSize: 15,
              fontWeight: 500,
              whiteSpace: "nowrap",
              transition: "background-color 0.2s ease, color 0.2s ease",
              "& svg": { flexShrink: 0, fontSize: 20 },
              "&:hover": { bgcolor: "#f1f5f9", color: "#0f172a" },
              "&.active": { bgcolor: "#eef2ff", color: "#4f46e5", fontWeight: 600 },
              "&.active:hover": { bgcolor: "#e0e7ff", color: "#4f46e5" },
            }}
          >
            {item.icon}
            <Box component="span" sx={{ display: collapsed ? "none" : "inline" }}>
              {item.label}
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: "auto", pt: 2, borderTop: "1px solid #e2e8f0", minWidth: 0 }}>
        <Button
          fullWidth
          onClick={handleLogout}
          startIcon={<LogoutIcon />}
          title="Logout"
          sx={{
            justifyContent: collapsed ? "center" : "flex-start",
            gap: 1.5,
            minWidth: 0,
            px: collapsed ? 0 : 2,
            py: 1.5,
            borderRadius: "12px",
            color: "#64748b",
            textTransform: "none",
            fontSize: 15,
            fontWeight: 500,
            "& .MuiButton-startIcon": { m: 0 },
            "&:hover": { bgcolor: "#fef2f2", color: "#dc2626" },
          }}
        >
          <Box component="span" sx={{ display: collapsed ? "none" : "inline" }}>
            Logout
          </Box>
        </Button>
      </Box>
    </Box>
  );
}