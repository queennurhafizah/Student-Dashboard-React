import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import type { Student } from "@/data/student";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const headCellSx = {
  px: { xs: 1.5, md: 2.5 },
  py: { xs: 1.25, md: 1.5 },
};

const bodyCellSx = {
  px: { xs: 1.5, md: 2.5 },
  py: { xs: 1.5, md: 1.75 },
  fontSize: 14,
  color: "#334155",
  borderBottom: "1px solid #f1f5f9",
};

const genderChipSx = {
  fontSize: 12,
  fontWeight: 600,
  borderRadius: "999px",
  bgcolor: "#dbeafe",
  color: "#1d4ed8",
};

const genderChipPinkSx = {
  ...genderChipSx,
  bgcolor: "#fce7f3",
  color: "#cc3976",
};

const statusChipSx = {
  fontSize: 12,
  fontWeight: 600,
  borderRadius: "999px",
};

const statusAktifSx = {
  ...statusChipSx,
  bgcolor: "#56c780",
  color: "#ffffff",
};

const statusNonaktifSx = {
  ...statusChipSx,
  bgcolor: "#ef4444",
  color: "#ffffff",
};

type StudentTableProps = {
  students: Student[];
  numberOffset?: number;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
};

export default function StudentTable({
  students,
  numberOffset = 0,
  onEdit,
  onDelete,
}: StudentTableProps) {
  const showActions = Boolean(onEdit || onDelete);
  const colCount = showActions ? 7 : 6;

  return (
    <TableContainer sx={{ width: "100%", overflow: "auto" }}>
      <Table sx={{ minWidth: 680 }}>
        <TableHead
          sx={{
            "& .MuiTableCell-head": {
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04",
              color: "#475569",
              bgcolor: "f1f5f9",
              borderBottom: "2px solid #cbd5e1",
            },
          }}
        >
          <TableRow className="student-table-head-row">
            <TableCell align="center" className="col-no" sx={headCellSx}>
              No
            </TableCell>
            <TableCell sx={headCellSx}>Nama</TableCell>
            <TableCell sx={headCellSx}>NIS</TableCell>
            <TableCell sx={headCellSx}>Kelas</TableCell>
            <TableCell sx={headCellSx}>Jenis Kelamin</TableCell>
            <TableCell sx={headCellSx}>Status</TableCell>
            {showActions && (
              <TableCell align="center" className="col-actions" sx={headCellSx}>
                Aksi
              </TableCell>
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {students.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={colCount}
                align="center"
                sx={{ py: 4, color: "#94a3b8", fontSize: 14 }}
              >
                Data siswa tidak ditemukan
              </TableCell>
            </TableRow>
          )}

          {students.map((student, index) => {
            const isAktif = student.status === "Aktif";
            const isLaki = student.gender === "L";

            return (
              <TableRow
                key={student.id}
                hover
                sx={{
                  "&:last-child td": { borderBottom: 0 },
                  "&:hover td": { bgcolor: "f8fafc" },
                }}
              >
                <TableCell
                  align="center"
                  className="col-no"
                  sx={{
                    ...bodyCellSx,
                    width: 56,
                    color: "#94a3b8",
                    fontWeight: 600,
                  }}
                >
                  {numberOffset + index + 1}
                </TableCell>
                <TableCell sx={bodyCellSx}>
                  <Link
                    to={`/students/${student.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        fontWeight: 600,
                        color: "#0f172a",
                        fontSize: "inherit",
                        "&:hover": {
                          color: "#4f46e5",
                          textDecoration: "underline",
                        },
                      }}
                    >
                      {student.name}
                    </Typography>
                  </Link>
                </TableCell>
                <TableCell sx={bodyCellSx}>{student.nis}</TableCell>
                <TableCell sx={bodyCellSx}>
                  <Chip
                    label={student.kelas}
                    size="small"
                    sx={{
                      fontSize: 12,
                      fontWeight: 600,
                      borderRadius: "8px",
                      bgcolor: "#f1f5f9",
                      color: "#0f172a",
                    }}
                  />
                </TableCell>
                <TableCell sx={bodyCellSx}>
                  <Chip
                    label={isLaki ? "Laki-laki" : "Perempuan"}
                    size="small"
                    sx={isLaki ? genderChipSx : genderChipPinkSx}
                  />
                </TableCell>
                <TableCell sx={bodyCellSx}>
                  <Chip
                    label={student.status}
                    size="small"
                    sx={isAktif ? statusAktifSx : statusNonaktifSx}
                  />
                </TableCell>
                {showActions && (
                  <TableCell
                    align="center"
                    className="col-actions"
                    sx={bodyCellSx}
                  >
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: { xs: 1.5, md: 1 },
                      }}
                    >
                      {onEdit && (
                        <IconButton
                          sx={{
                            width: { xs: 36, md: 32 },
                            height: { xs: 36, md: 32 },
                            color: "#4f46e5",
                            bgcolor: "#eef2ff",
                            "&:hover": { bgcolor: "#e0e7ff" },
                          }}
                          size="small"
                          className="student-edit-btn"
                          onClick={() => onEdit(student)}
                          aria-label={`Ubah data ${student.name}`}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}
                      {onDelete && (
                        <IconButton
                          sx={{
                            width: { xs: 36, md: 32 },
                            height: { xs: 36, md: 32 },
                            color: "#dc2626",
                            bgcolor: "#fef2f2",
                            "&:hover": { bgcolor: "#fee2e2" },
                          }}
                          size="small"
                          className="student-delete-btn"
                          onClick={() => onDelete(student)}
                          aria-label={`Hapus data ${student.name}`}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
