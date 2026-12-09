import { Link } from "react-router-dom";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import MaleOutlinedIcon from "@mui/icons-material/MaleOutlined";
import FemaleOutlinedIcon from "@mui/icons-material/FemaleOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import StatCard from "@/components/dashboard/StatCard";
import InactiveStudents from "@/components/dashboard/InactiveStudent";
import { countByGender } from "@/lib/filterStudents";
import { useStudents } from "@/context/StudentsProvider";
import { useSettings } from "@/context/SettingsProvider";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Stack from "@mui/material/Stack";

export default function Dashboard() {
  const { students } = useStudents();

  const totalSiswa = students.length;
  const totalLaki = countByGender(students, "L");
  const totalPerempuan = countByGender(students, "P");
  const totalKelas = new Set(students.map((s) => s.kelas)).size;
  const { user, school } = useSettings();
  const topStudents = students.slice(0, 5);
  const inactiveStudents = students.filter((s) => s.status === "Tidak Aktif");

  return (
    <Stack component="section" spacing={3}>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          px: { xs: 2.5, sm: 3.5 },
          py: { xs: 2.25, sm: 3 },
          borderRadius: { xs: "16px", sm: "20px" },
          background:
            "linear-gradient(135deg, #4f46e5 0%, #6366f1 60%, #818cf8 100%)",
          boxShadow: "0 10px 30px rgba(79, 70, 229, 0.2)",
          color: "#ffffff",
          "&::after": {
            content: '""',
            position: "absolute",
            top: -48,
            right: -48,
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.12)",
            pointerEvents: "none",
          },
          "& > *": { position: "relative", zIndex: 1 },
        }}
      >
        <Chip
          size="small"
          label={`${school.tahunAjaran} · Semester ${school.semester}`}
          sx={{
            mb: 1.25,
            fontSize: 12,
            fontWeight: 600,
            bgcolor: "rgba(255, 255, 255, 0.18)",
            color: "#ffffff",
            borderRadius: "999px",
          }}
        />
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: 20, sm: 24 },
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          Selamat datang, {user.nama}
        </Typography>
        <Typography
          sx={{ mt: 0.75, fontSize: 14, color: "rgba(255, 255, 255, 0.85)" }}
        >
          Berikut ringkasan data siswa {school.namaSekolah} saat ini.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(1, minmax(0, 1fr))",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        <StatCard
          title="Total Siswa"
          value={totalSiswa}
          icon={<GroupOutlinedIcon />}
          variant="indigo"
        />
        <StatCard
          title="Siswa Perempuan"
          value={totalPerempuan}
          icon={<FemaleOutlinedIcon />}
          variant="pink"
        />
        <StatCard
          title="Siswa Laki-laki"
          value={totalLaki}
          icon={<MaleOutlinedIcon />}
          variant="blue"
        />
        <StatCard
          title="Total Kelas"
          value={totalKelas}
          icon={<SchoolOutlinedIcon />}
          variant="green"
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "minmax(0, 1.6fr) minmax(0, 1fr)",
          },
          gap: 2.5,
          alignItems: "stretch",
        }}
      >
        <Card
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
              px: { xs: 2, md: 2.5 },
              py: 2,
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <Typography
              component="h3"
              sx={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}
            >
              5 Siswa Teratas
            </Typography>
            <Chip
              size="small"
              label="Cuplikan"
              sx={{
                fontSize: 12,
                fontWeight: 600,
                bgcolor: "#eef2ff",
                color: "#4f46e5",
                borderRadius: "999px",
              }}
            />
          </Box>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 560 }}>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f8fafc" }}>
                  {[
                    "No",
                    "Nama",
                    "NIS",
                    "Kelas",
                    "Jenis Kelamin",
                    "Status",
                  ].map((head, i) => (
                    <TableCell
                      key={head}
                      align={i === 0 ? "center" : i === 6 ? "right" : "left"}
                      sx={{
                        width: i === 0 ? 56 : undefined,
                        py: 1.5,
                        px: { xs: 1.5, sm: 2 },
                        fontSize: 12,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        color: "#64748b",
                        borderBottom: "1px solid #e2e8f0",
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {topStudents.map((student, index) => {
                  const isAktif = student.status === "Aktif";
                  const isLaki = student.gender === "L";
                  return (
                    <TableRow
                      key={student.id}
                      hover
                      sx={{
                        bgcolor: index % 2 === 1 ? "#fafbfc" : "transparent",
                        "&:last-child td": { borderBottom: 0 },
                      }}
                    >
                      <TableCell
                        align="center"
                        sx={{
                          width: 56,
                          px: 1.5,
                          py: 2,
                          fontSize: 14,
                          fontWeight: 600,
                          color: "#94a3b8",
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        {index + 1}
                      </TableCell>
                      <TableCell
                        sx={{
                          px: { xs: 1.5, sm: 2 },
                          py: 2,
                          fontSize: 14,
                          fontWeight: 600,
                          color: "#0f172a",
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        {student.name}
                      </TableCell>
                      <TableCell
                        sx={{
                          px: { xs: 1.5, sm: 2 },
                          py: 2,
                          fontSize: 14,
                          color: "#475569",
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        {student.nis}
                      </TableCell>
                      <TableCell
                        sx={{
                          px: { xs: 1.5, sm: 2 },
                          py: 2,
                          fontSize: 15,
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        <Chip
                          label={student.kelas}
                          size="small"
                          sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#0f172a",
                          }}
                        />
                      </TableCell>
                      <TableCell
                        sx={{
                          px: { xs: 1.5, sm: 2 },
                          py: 2,
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        <Chip
                          label={isLaki ? "Laki-laki" : "Perempuan"}
                          size="small"
                          sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            borderRadius: "999px",
                            bgcolor: isLaki ? "#dbeafe" : "#fce7f3",
                            color: isLaki ? "#1d4ed8" : "#cc3976",
                          }}
                        />
                      </TableCell>
                      <TableCell
                        sx={{
                          px: { xs: 1.5, sm: 2 },
                          py: 2,
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        <Chip
                          label={student.status}
                          size="small"
                          sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            borderRadius: "999px",
                            bgcolor: isAktif ? "#56c780" : "#ef4444",
                            color: "#ffffff",
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              px: { xs: 2, sm: 2.5 },
              py: 1.5,
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <Button
              component={Link}
              to="/students"
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: 14,
                color: "#4f46e5",
                "&:hover": {
                  textDecoration: "underline",
                  bgcolor: "transparent",
                },
              }}
            >
              Lihat semua siswa →
            </Button>
          </Box>
        </Card>

        <InactiveStudents students={inactiveStudents} />
      </Box>
    </Stack>
  );
}
