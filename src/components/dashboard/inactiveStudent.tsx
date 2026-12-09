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

type InactiveStudentsProps = {
  students: Student[];
};

const cellSx = {
  px: { xs: 1.5, md: 2 },
  py: 1.25,
  fontSize: 13,
  color: "#334155",
  borderBottom: "1px solid #f1f5f9",
};

export default function InactiveStudents({ students }: InactiveStudentsProps) {
  return (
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
          Siswa Tidak Aktif
        </Typography>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#64748b" }}>
          {students.length} siswa
        </Typography>
      </Box>

      {students.length === 0 ? (
        <Typography sx={{ p: 2.5, fontSize: 13, color: "#059669" }}>
          Semua siswa berstatus aktif.
        </Typography>
      ) : (
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table size="small" sx={{ minWidth: 320 }}>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    ...cellSx,
                    fontWeight: 700,
                    color: "#64748b",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    py: 1.5,
                  }}
                >
                  Nama
                </TableCell>
                <TableCell
                  sx={{
                    ...cellSx,
                    fontWeight: 700,
                    color: "#64748b",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  NIS
                </TableCell>
                <TableCell
                  sx={{
                    ...cellSx,
                    fontWeight: 700,
                    color: "#64748b",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  Kelas
                </TableCell>
                <TableCell
                  sx={{
                    ...cellSx,
                    fontWeight: 700,
                    color: "#64748b",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow
                  key={student.id}
                  hover
                  sx={{ "&:last-child td": { borderBottom: 0 } }}
                >
                  <TableCell
                    sx={{ ...cellSx, fontWeight: 600, color: "#0f172a" }}
                  >
                    {student.name}
                  </TableCell>
                  <TableCell sx={cellSx}>{student.nis}</TableCell>
                  <TableCell sx={cellSx}>{student.kelas}</TableCell>
                  <TableCell sx={cellSx}>
                    <Chip
                      label="Tidak Aktif"
                      size="small"
                      variant="outlined"
                      sx={{
                        fontSize: 11,
                        fontWeight: 600,
                        borderRadius: "999px",
                        color: "#dc2626",
                        borderColor: "#fecaca",
                        bgcolor: "#fef2f2",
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
