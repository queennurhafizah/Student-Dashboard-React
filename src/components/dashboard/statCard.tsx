import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

type StatCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  variant?: "indigo" | "blue" | "pink" | "green";
};

const variantColors = {
  indigo: { bg: "#eef2ff", color: "#4f46e5" },
  blue: { bg: "#eff6ff", color: "#2563eb" },
  pink: { bg: "#fdf2f8", color: "#db2777" },
  green: { bg: "#ecfdf5", color: "#059669" },
};

export default function StatCard({
  title,
  value,
  icon,
  variant = "indigo",
}: StatCardProps) {
  const palette = variantColors[variant];

  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 1.5, sm: 2 },
        p: { xs: 1.75, sm: 2.5 },
        minWidth: 0,
        border: "1px solid #e2e8f0",
        borderRadius: "16px",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
        cursor: "default",
        transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
        "&:hover": {
          transform: "translateY(-3px)",
          borderColor: "#c7d2fe",
          boxShadow: "0 8px 20px rgba(79, 70, 229, 0.1)",
          "& .stat-icon": { transform: "scale(1.06)" },
        },
        "@media (hover: none)": {
          "&:hover": {
            transform: "none",
            borderColor: "#e2e8f0",
            boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
            "& .stat-icon": { transform: "none" },
          },
        },
      }}
    >
      <Box
        className="stat-icon"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          width: { xs: 40, sm: 48 },
          height: { xs: 40, sm: 48 },
          borderRadius: { xs: "12px", sm: "14px" },
          bgcolor: palette.bg,
          color: palette.color,
          transition: "transform 0.2s ease",
          "& svg": { fontSize: { xs: 20, sm: 24 } },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: { xs: 22, sm: 26 },
            fontWeight: 700,
            lineHeight: 1.1,
            color: "#0f172a",
          }}
        >
          {value}
        </Typography>
        <Typography
          sx={{
            mt: 0.5,
            fontSize: { xs: 12, sm: 13 },
            color: "#64748b",
            whiteSpace: { xs: "normal", sm: "nowrap" },
          }}
        >
          {title}
        </Typography>
      </Box>
    </Card>
  );
}