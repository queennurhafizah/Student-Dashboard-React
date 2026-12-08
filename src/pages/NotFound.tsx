import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

export default function NotFound() {
  return (
    <Card
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: "16px",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
          px: 3,
          py: 6,
          textAlign: "center",
        }}
      >
        <Typography sx={{ fontSize: 48, fontWeight: 800, color: "#4f46e5", lineHeight: 1 }}>
          404
        </Typography>
        <Typography component="h2" sx={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>
          Halaman tidak ditemukan
        </Typography>
        <Typography sx={{ fontSize: 14, color: "#64748b" }}>
          Alamat yang kamu buka tidak tersedia atau sudah dipindahkan.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{
            mt: 1,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: "#4f46e5",
            boxShadow: "none",
            "&:hover": { bgcolor: "#4338ca", boxShadow: "none" },
          }}
        >
          Kembali ke Dashboard
        </Button>
      </Box>
    </Card>
  );
}