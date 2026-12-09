import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import TablePagination from "@mui/material/TablePagination";
import AddIcon from "@mui/icons-material/Add";
import { filterStudents } from "@/lib/filterStudents";
import { useSearch } from "@/components/SearchProvider";
import { useStudents } from "@/context/StudentsProvider";
import type { Student } from "@/data/student";
import StudentTable from "@/components/students/StudentTable";
import StudentFormDialog from "@/components/students/StudentFormDialog";
import DeleteConfirmDialog from "@/components/students/DeleteConfirmDialog";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { Alert, Snackbar } from "@mui/material";

export default function StudentsView() {
  const { students, addStudent, updateStudent, deleteStudent } = useStudents();
  const { query } = useSearch();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = filterStudents(students, query);
  const isFiltering = query.trim() !== "";

  useEffect(() => {
    setPage(0);
  }, [query]);

  const lastPage = Math.max(0, Math.ceil(filtered.length / rowsPerPage) - 1);
  const currentPage = Math.min(page, lastPage);

  const pageStudents = filtered.slice(
    currentPage * rowsPerPage,
    currentPage * rowsPerPage + rowsPerPage,
  );

  function checkNisTaken(nis: string): string | null {
    const owner = students.find(
      (s) => s.nis === nis && s.id !== editingStudent?.id,
    );
    return owner ? owner.name : null;
  }

  function openAdd() {
    setEditingStudent(null);
    setFormKey((k) => k + 1);
    setDialogOpen(true);
  }

  function openEdit(student: Student) {
    setEditingStudent(student);
    setFormKey((k) => k + 1);
    setDialogOpen(true);
  }

  async function handleSave(data: Parameters<typeof addStudent>[0]) {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, data);
      } else {
        await addStudent(data);
      }
      setDialogOpen(false);
    } catch (error) {
      setToast(
        error instanceof Error ? error.message : "Gagal menyimpan data siswa",
      );
      throw error;
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteStudent(deleteTarget.id);
      setDeleteTarget(null);
    } catch (error) {
      setToast(
        error instanceof Error ? error.message : "Gagal menghapus siswa",
      );
      setDeleteTarget(null);
    }
  }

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
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          px: { xs: 2, sm: 2.5 },
          py: { xs: 2, sm: 2 },
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Typography
            component="h2"
            sx={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}
          >
            Daftar Siswa
          </Typography>
          <Chip
            size="small"
            label={
              isFiltering
                ? `${filtered.length} dari ${students.length} siswa`
                : `${students.length} siswa`
            }
            sx={{
              fontSize: 13,
              fontWeight: 600,
              bgcolor: "#eef2ff",
              color: "#4f46e5",
              borderRadius: "999px",
              px: 0.5,
            }}
          />
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openAdd}
          sx={{
            width: { xs: "100%", sm: "auto" },
            ml: { sm: 3 },
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: "#4f46e5",
            boxShadow: "none",
            "&:hover": { bgcolor: "#4338ca", boxShadow: "none" },
          }}
        >
          Tambah Siswa
        </Button>
      </Box>

      <StudentTable
        students={pageStudents}
        numberOffset={currentPage * rowsPerPage}
        onEdit={openEdit}
        onDelete={(student) => setDeleteTarget(student)}
      />

      <TablePagination
        sx={{
          color: "#64748b",
          fontSize: 13,
          borderTop: "1px solid #e2e8f0",
          "& .MuiToolbar-root": {
            minHeight: 56,
            px: { xs: 1, sm: 2 },
          },
          "& .MuiTablePagination-selectLabel": {
            m: 0,
            fontSize: 13,
            display: { xs: "none", sm: "block" },
          },
          "& .MuiTablePagination-displayedRows": {
            m: 0,
            fontSize: 13,
          },
          "& .MuiTablePagination-select": {
            borderRadius: "8px",
          },
          "& .MuiIconButton-root": {
            color: "#4f46e5",
          },
          "& .MuiIconButton-root.Mui-disabled": {
            color: "#cbd5e1",
          },
          "& .MuiTablePagination-selectIcon": {
            color: "#4f46e5",
          },
        }}
        component="div"
        count={filtered.length}
        page={currentPage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25, 50]}
        labelRowsPerPage="Baris per halaman"
        onPageChange={(_event, newPage) => setPage(newPage)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
      />

      <StudentFormDialog
        key={formKey}
        open={dialogOpen}
        student={editingStudent}
        checkNisTaken={checkNisTaken}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <DeleteConfirmDialog
        open={deleteTarget !== null}
        student={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <Snackbar
        open={toast !== null}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" variant="filled" onClose={() => setToast(null)}>{toast}</Alert>
      </Snackbar>
    </Card>
  );
}
