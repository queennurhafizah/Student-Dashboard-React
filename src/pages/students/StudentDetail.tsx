import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useStudents } from "@/context/StudentsProvider";
import StudentFormDialog from "@/components/students/StudentFormDialog";
import { genderLabel } from "@/lib/filterStudents";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import Box from "@mui/material/Box";

export default function StudentDetail() {
  const { id } = useParams();
  const { students, updateStudent } = useStudents();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <section className="students-card not-found">
        <div className="not-found-body">
          <p className="not-found-text">
            Siswa dengan id {id} tidak ditemukan.
          </p>
          <Link to="/students" className="dashboard-link">
            Kembali ke Data Siswa
          </Link>
        </div>
      </section>
    );
  }

  const currentStudent = student;

  function checkNisTaken(nis: string): string | null {
    const owner = students.find(
      (s) => s.nis === nis && s.id !== currentStudent.id,
    );
    return owner ? owner.name : null;
  }

  function openEdit() {
    setFormKey((k) => k + 1);
    setDialogOpen(true);
  }

  const isAktif = student.status === "Aktif";

  return (
    <div className="student-detail">
      <section className="student-detail-greeting">
        <p className="student-detail-intro">
          Kelola dan perbarui informasi profil serta status akademik{" "}
          <strong>siswa</strong> dengan <strong>mudah</strong> di sini.
        </p>
        <span className="student-detail-divider" />
      </section>

      <section className="student-detail-card">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            rowGap: { xs: 2.75, md: 3.5 },
            columnGap: { xs: 0, md: 6 },
          }}
        >
          <div className="student-detail-item">
            <span className="student-detail-label">
              <PersonOutlinedIcon /> Nama Lengkap
            </span>
            <span className="student-detail-value">{student.name}</span>
          </div>
          <div className="student-detail-item">
            <span className="student-detail-label">
              <BadgeOutlinedIcon /> NIS
            </span>
            <span className="student-detail-value">{student.nis}</span>
          </div>
          <div className="student-detail-item">
            <span className="student-detail-label">
              <SchoolOutlinedIcon /> Kelas
            </span>
            <span className="student-detail-value">{student.kelas}</span>
          </div>
          <div className="student-detail-item">
            <span className="student-detail-label">
              <WcOutlinedIcon /> Jenis Kelamin
            </span>
            <span className="student-detail-value">
              {genderLabel(student.gender)}
            </span>
          </div>
          <div className="student-detail-item">
            <span className="student-detail-label">
              <VerifiedUserOutlinedIcon /> Status
            </span>
            <span className="student-detail-badge">{student.status}</span>
          </div>
        </Box>
      </section>

      <div className="student-detail-actions">
        <Button
          component={Link}
          to="/students"
          startIcon={<ArrowBackIcon />}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            color: "#4f46e5",
            borderRadius: "10px",
            "&:hover": { bgcolor: "#eef2ff" },
          }}
        >
          Kembali
        </Button>
        <Button
          variant="contained"
          startIcon={<EditOutlinedIcon />}
          onClick={openEdit}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: "#4f46e5",
            boxShadow: "none",
            "&:hover": { bgcolor: "#4338ca", boxShadow: "none" },
          }}
        >
          Ubah
        </Button>
      </div>

      <StudentFormDialog
        key={formKey}
        open={dialogOpen}
        student={student}
        checkNisTaken={checkNisTaken}
        onClose={() => setDialogOpen(false)}
        onSave={(data) => updateStudent(currentStudent.id, data)}
      />
    </div>
  );
}
