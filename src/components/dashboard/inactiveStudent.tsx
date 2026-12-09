import type { Student } from "@/data/student";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";
import Typography from "@mui/material/Typography";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";

type InactiveStudentsProps = {
  students: Student[];
};

const headSx = {
  py: 1.25,
  px: 2,
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "#64748b",
  borderBottom: "1px solid #e2e8f0",
};

const cellSx = {
  px: 2,
  py: 1.5,
  fontSize: 13,
  color: "#334155",
  borderBottom: "1px solid #f1f5f9",
};

export default function InactiveStudents({ students }: InactiveStudentsProps) {
  return (
    <Card
      sx={{
        alignSelf: "start",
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
          px: 2.5,
          py: 2,
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <Typography
          component="h3"
          sx={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}
        >
          Siswa Tidak Aktif
        </Typography>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#ef4444" }}>
          {students.length} siswa
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: 1,
          px: 2.5,
          py: 1.5,
          bgcolor: "#fffbeb",
          borderBottom: "1px solid #fde68a",
        }}
      >
        <WarningAmberOutlinedIcon sx={{ fontSize: 18, color: "#b45309", mt: "1px" }} />
        <Typography sx={{ fontSize: 12.5, lineHeight: 1.5, color: "#92400e" }}>
          Ada <strong>{students.length} siswa</strong> yang berstatus tidak aktif.
          Pastikan data status sudah sesuai dengan kondisi sebenarnya.
        </Typography>
      </Box>

      {students.length === 0 ? (
        <Typography sx={{ p: 2.5, fontSize: 13, color: "#059669" }}>
          Semua siswa berstatus aktif.
        </Typography>
      ) : (
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 320 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={headSx}>Nama</TableCell>
                <TableCell sx={headSx}>NIS</TableCell>
                <TableCell sx={headSx}>Kelas</TableCell>
                <TableCell align="right" sx={headSx}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow
                  key={student.id}
                  hover
                  sx={{ "&:last-child td": { borderBottom: 0 } }}
                >
                  <TableCell sx={{ ...cellSx, fontWeight: 600, color: "#0f172a" }}>
                    {student.name}
                  </TableCell>
                  <TableCell sx={cellSx}>{student.nis}</TableCell>
                  <TableCell sx={cellSx}>{student.kelas}</TableCell>
                  <TableCell align="right" sx={cellSx}>
                    <Chip
                      label="Tidak Aktif"
                      size="small"
                      sx={{
                        fontSize: 11,
                        fontWeight: 600,
                        borderRadius: "999px",
                        bgcolor: "#ef4444",
                        color: "#ffffff",
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Card>
  );
}