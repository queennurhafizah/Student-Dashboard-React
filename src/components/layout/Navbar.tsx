import { Link, useLocation } from "react-router-dom";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useSearch } from "@/components/SearchProvider";
import { useSettings } from "@/context/SettingsProvider";

const pageInfo: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Ringkasan data siswa" },
  "/students": { title: "Data Siswa", subtitle: "Daftar seluruh siswa" },
  "/settings": { title: "Pengaturan", subtitle: "Atur preferensi aplikasi" },
};

const todayText = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Navbar() {
  const { pathname } = useLocation();
  const info =
    pathname.startsWith("/students/") && pathname !== "/students"
      ? { title: "Detail Siswa", subtitle: "Informasi lengkap siswa" }
      : (pageInfo[pathname] ?? { title: "Halaman", subtitle: "" });
  const { query, setQuery } = useSearch();
  const { user } = useSettings();

  return (
    <Box
      component="header"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr) auto",
          sm: "minmax(0, 1fr) auto",
          md: "auto minmax(0, 1fr) auto",
        },
        gridTemplateAreas: {
          xs: '"title profile" "search search"',
          sm: '"title profile" "search search"',
          md: '"title search profile"',
        },
        alignItems: "center",
        columnGap: { xs: 1.5, md: 2 },
        rowGap: { xs: 1.25, md: 1.5 },
        width: "100%",
        boxSizing: "border-box",
        mb: { xs: 2, md: 2.5, lg: 3 },
        px: { xs: 1.75, sm: 1.75, md: 2, lg: 2.5 },
        py: { xs: 1.5, sm: 1.5, md: 1.5, lg: 1.75 },
        bgcolor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "16px",
        boxShadow:
          "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.03)",
      }}
    >
      <Box
        sx={{
          gridArea: "title",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
          minWidth: 0,
        }}
      >
        <Typography
          component="h1"
          sx={{
            m: 0,
            fontSize: { xs: 16, sm: 18, md: 18, lg: 20 },
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#0f172a",
            whiteSpace: "nowrap",
          }}
        >
          {info.title}
        </Typography>
        <Typography
          sx={{
            display: { xs: "none", sm: "none", md: "block" },
            fontSize: { md: 12, lg: 13 },
            color: "#94a3b8",
            whiteSpace: "nowrap",
          }}
        >
          {info.subtitle}
        </Typography>
      </Box>

      {pathname === "/students" && (
        <Box
          sx={{
            gridArea: "search",
            justifySelf: { xs: "stretch", sm: "stretch", md: "center" },
            width: "100%",
            maxWidth: { xs: "none", sm: "none", md: 260, lg: 420 },
            minWidth: 0,
          }}
        >
          <TextField
            size="small"
            fullWidth
            placeholder="Cari nama, NIS, kelas, atau gender..."
            variant="outlined"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: { xs: 38, md: 36, lg: 40 },
                borderRadius: "12px",
                bgcolor: "#f8fafc",
                fontSize: { xs: 13, lg: 14 },
                px: "12px",
                "& fieldset": { borderColor: "#e2e8f0" },
                "&:hover fieldset": { borderColor: "#cbd5e1" },
                "&.Mui-focused": { bgcolor: "#ffffff" },
                "&.Mui-focused fieldset": {
                  borderColor: "#4f46e5",
                  borderWidth: 1,
                },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: "#94a3b8" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      )}

      {pathname === "/" && (
        <Box
          sx={{
            gridArea: "search",
            justifySelf: { xs: "start", sm: "start", md: "center" },
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontSize: { xs: 13, lg: 14 },
            fontWeight: 500,
            color: "#475569",
            "& svg": { color: "#4f46e5" },
          }}
        >
          <CalendarTodayOutlinedIcon fontSize="small" />
          <span>{todayText}</span>
        </Box>
      )}

      <Box
        component={Link}
        to="/settings"
        aria-label="Buka pengaturan akun"
        sx={{
          gridArea: "profile",
          justifySelf: "end",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: { xs: 0, sm: 0.5, md: 0.5 },
          width: "auto",
          pl: { xs: 0.5, lg: 0.75 },
          pr: { xs: 0.5, sm: 1.5, lg: 2 },
          py: { xs: 0.5, sm: 0.5, lg: 0.75 },
          borderRadius: "999px",
          bgcolor: "#f8fafc",
          border: "1px solid #e2e8f0",
          cursor: "pointer",
          textDecoration: "none",
          transition: "background-color 0.2s ease",
          "&:hover": { bgcolor: "#f1f5f9" },
          "&:focus-visible": {
            outline: "2px solid #4f46e5",
            outlineOffset: "2px",
          },
        }}
      >
        <Avatar
          sx={{
            width: { xs: 40, lg: 36 },
            height: { xs: 40, lg: 36 },
            fontSize: { xs: 16, lg: 13 },
            fontWeight: 600,
            background: "linear-gradient(135deg, #818cf8, #4f46e5)",
            color: "#ffffff",
          }}
        >
          {getInitials(user.nama)}
        </Avatar>

        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            gap: "2px",
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 600,
              lineHeight: 1.2,
              color: "#0f172a",
              whiteSpace: "nowrap",
            }}
          >
            {user.nama}
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#64748b" }}>
            {user.jabatan}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
