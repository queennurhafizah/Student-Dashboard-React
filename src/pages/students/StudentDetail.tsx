import { useStudents } from "@/context/StudentsProvider";
import { Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function StudentDetail() {
  const { id } = useParams();
  const { students } = useStudents();

  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <section className="students-card student-detail">
        <div className="students-detail-body">
          <p>Siswa dengan id {id} tidak ditemukan.</p>
          <Link to="/students" className="dashboard-link">
            Kembali ke Data Siswa
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="students-card student-detail">
      <div className="students-card-header">
        <h2 className="students-cars-tittle">Detail Siswa</h2>
        <Button
          component={Link}
          to="/students"
          startIcon={<ArrowBackIcon />}
          className="student-btn-cancel"
        >Kembali
        </Button>
      </div>

      <div className="student-detail-body">
        <div className="student-detail-row">
            <span className="student-detail-label">Nama</span>
            <span className="student-detail-value">{student.name}</span>
        </div>
        <div className="student-detail-row">
            <span className="student-detail-label">NIS</span>
            <span className="student-detail-value">{student.nis}</span>
        </div>
        <div className="student-detail-row">
            <span className="student-detail-label">Kelas</span>
            <span className="student-detail-value">{student.kelas}</span>
        </div>
        <div className="student-detail-row">
            <span className="student-detail-label">Jenis Kelamin</span>
            <span className="student-detail-value">{student.gender}</span>
        </div>
        <div className="student-detail-row">
            <span className="student-detail-label">Status</span>
            <span className="student-detail-value">{student.status}</span>
        </div>
      </div>
    </section>
  );
}
