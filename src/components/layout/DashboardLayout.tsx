import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

export default function DashboardLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 599.95px)").matches) {
      setCollapsed(true);
    }
  }, []);

  return (
    <Box
      sx={{
        display: "grid",
        minHeight: "100vh",
        gridTemplateColumns: collapsed
          ? "72px minmax(0, 1fr)"
          : {
              xs: "72px minmax(0, 1fr)",
              sm: "200px minmax(0, 1fr)",
              md: "240px minmax(0, 1fr)",
            },
        transition: "grid-template-columns 0.25s ease",
      }}
    >
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      <Box
        onClick={() => setCollapsed(true)}
        sx={{
          display: collapsed ? "none" : { xs: "block", sm: "none" },
          position: "fixed",
          inset: 0,
          zIndex: 40,
          bgcolor: "rgba(15, 23, 42, 0.35)",
        }}
      />

      <Box
        component="main"
        sx={{
          gridColumn: 2,
          gridRow: 1,
          minWidth: 0,
          boxSizing: "border-box",
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 2.5, md: 3 },
        }}
      >
        <Navbar />
        <Outlet />
      </Box>
    </Box>
  );
}