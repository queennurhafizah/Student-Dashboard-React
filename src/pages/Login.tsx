import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useAuth } from "@/context/AuthProvider";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import Divider from "@mui/material/Divider";
import { useSettings } from "@/context/SettingsProvider";
import { useStudents } from "@/context/StudentsProvider";

export default function Login() {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { reload: reloadSettings } = useSettings();
  const { reload: reloadStudents } = useStudents();

  if (isLoggedIn) {
    const from = (location.state as { from?: string } | null)?.from ?? "/";
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username.trim() === "" || password === "") {
      setError("Username dan password wajib diisi.");
      return;
    }

    try {
      await login(username, password);
      await Promise.all([reloadSettings(), reloadStudents()]);
      const from = (location.state as { from?: string } | null)?.from ?? "/";
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Email atau password salah",
      );
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        background:
          "linear-gradient(135deg, #4f46e5 0%, #6366f1 45%, #cbd0f8 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: { xs: "none", sm: "flex" },
          flex: { sm: "1 1 50%", md: 1 },
          position: "relative",
          overflow: "hidden",
          flexDirection: "column",
          justifyContent: "center",
          px: { sm: 4, lg: 20 },
          color: "#ffffff",
          "&::before": {
            content: '""',
            position: "absolute",
            top: -120,
            left: -120,
            width: { sm: 240, md: 360 },
            height: { sm: 240, md: 360 },
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.08)",
            pointerEvents: "none",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: -160,
            right: -100,
            width: { sm: 280, md: 420 },
            height: { sm: 280, md: 420 },
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.06)",
            pointerEvents: "none",
          },
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            fontSize: { sm: 36, md: 56 },
            lineHeight: 1.1,
            mb: 2,
          }}
        >
          Hey, Hello!
        </Typography>
        <Typography
          sx={{ fontSize: { sm: 18, md: 22 }, fontWeight: 600, mb: 1.5 }}
        >
          Selamat datang di Student Dashboard
        </Typography>
        <Typography sx={{ maxWidth: 420, opacity: 0.8, lineHeight: 1.7 }}>
          Kelola data siswa, pantau statistik sekolah, dan perbarui pengaturan
          dalam satu tempat.
        </Typography>
      </Box>

      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#ffffff",
          px: 3,
          pt: 6,
          pb: 2,
          minHeight: "25vh",
        }}
      >
        <Typography
          sx={{ fontWeight: 800, fontSize: 30, lineHeight: 1.15, mb: 1 }}
        >
          Hey, Hello!
        </Typography>
        <Typography sx={{ fontSize: 15, fontWeight: 500, opacity: 0.9 }}>
          Selamat datang di Student Dashboard
        </Typography>
      </Box>

      <Box
        sx={{
          flex: { xs: "1 1 auto", sm: "0 0 45%", md: "0 0 40%" },
          display: "flex",
          alignItems: { xs: "flex-end", md: "flex-end" },
          justifyContent: { xs: "center", sm: "flex-start" },
          pr: { xs: 2, sm: 2 },
          pl: { xs: 2, sm: 0 },
          py: { xs: 0, sm: 0 },
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", sm: 360, md: 420 },
            height: { xs: "75vh", sm: "85vh", md: "85vh" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRadius: {
              xs: "28px 28px 0 0",
              sm: "24px 24px 0 0",
              md: "24px 24px 0 0",
            },
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.18)",
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              p: { xs: 3, sm: 4 },
              px: { md: 5 },
              py: { md: 5 },
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg, #4f46e5, #818cf8)",
                  color: "#ffffff",
                  boxShadow: "0 8px 20px rgba(79, 70, 229, 0.3)",
                }}
              >
                <SchoolOutlinedIcon sx={{ fontSize: 32 }} />
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <Typography
                variant="h5"
                component="h1"
                sx={{ fontWeight: 700, textAlign: "center", color: "#0f172a" }}
              >
                Selamat Datang
              </Typography>
              <Typography
                variant="body2"
                sx={{ textAlign: "center", color: "#64748b", mt: 0.5, mb: 3 }}
              >
                Masuk untuk melanjutkan ke dashboard
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  sx={{ mb: 2 }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutlinedIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  sx={{ mb: 3 }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlinedIcon fontSize="small" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={
                              showPassword
                                ? "Sembunyikan password"
                                : "Tampilkan password"
                            }
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                          >
                            {showPassword ? (
                              <VisibilityOffOutlinedIcon fontSize="small" />
                            ) : (
                              <VisibilityOutlinedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{
                    py: 1.4,
                    borderRadius: 3,
                    fontWeight: 600,
                    textTransform: "none",
                    bgcolor: "#4f46e5",
                    "&:hover": { bgcolor: "#4338ca" },
                  }}
                >
                  Login
                </Button>
              </Box>
            </Box>

            <Box sx={{ mt: "auto", pt: 2, textAlign: "center" }}>
              <Divider sx={{ mb: 2, borderColor: "#818cf8" }} />
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Student Dashboard · Sistem Data Siswa
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
