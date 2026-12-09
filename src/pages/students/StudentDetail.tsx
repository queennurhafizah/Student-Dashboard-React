import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { useStudents } from "@/context/StudentsProvider";
import StudentFormdialog from "@/components/students/StudentFormDialog";
import { genderLabel } from "@/lib/filterStudents";

type DetailItemProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
};

function DetailItem({ icon, label, children }: DetailItemProps) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", color: "#64748b", mb: 0.75 }}
      >
        <Box
          sx={{ display: "flex", color: "#94a3b8", "& svg": { fontSize: 18 } }}
        >
          {icon}
        </Box>
        <Typography sx={{ fontSize: 14, fontWeight: 500, color: "#64748b" }}>
          {label}
        </Typography>
      </Stack>
      {children}
    </Box>
  );
}

const valueSx = {
  fontSize: { xs: 16, sm: 18 },
  fontWeight: 700,
  color: "#0f172a",
  overflowWrap: "anywhere",
};

export default function StudentDetail() {
  const { id } = useParams();
  const { students, updateStudent } = useStudents();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const student = students.find((s) => s.id === Number(id));

  if (!student) {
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
            p: 4,
            textAlign: "center",
          }}
        >
          <Typography sx={{ fontSize: 14, color: "#64748b" }}>
            Siswa dengan id {id} tidak ditemukan.
          </Typography>
          <Button
            component={Link}
            to="/students"
            sx={{ textTransform: "none", fontWeight: 600, color: "#4f46e5" }}
          >
            Kembali ke Data Siswa
          </Button>
        </Box>
      </Card>
    );
  }

  const currentStudent = student;
  const isAktif = student.status === "Aktif";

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

  return (
    <Stack spacing={3}>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          px: { xs: 2.5, md: 4 },
          py: { xs: 3.5, md: 4.5 },
          borderRadius: "16px",
          background:
            "radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px) 0 0 / 18px 18px, linear-gradient(135deg, #3730a3 0%, #4f46e5 45%, #6366f1 75%, #a5b4fc 100%)",
          boxShadow: "0 12px 32px rgba(79, 70, 229, 0.25)",
          textAlign: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 60%)",
            pointerEvents: "none",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            top: -70,
            right: -40,
            width: 220,
            height: 220,
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.14)",
            filter: "blur(6px)",
            pointerEvents: "none",
          },
        }}
      >
        <Typography
          component="p"
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: 700,
            mx: "auto",
            fontFamily: '"Plus Jakarta Sans", Arial, Helvetica, sans-serif',
            fontSize: { xs: 16, md: 20 },
            fontWeight: 600,
            lineHeight: { xs: 1.7, md: 1.75 },
            letterSpacing: { xs: "0.01em", md: "0.11em" },
            color: "#ffffff",
            "& strong": {
              fontWeight: 900,
              textShadow: "0 0 18px rgba(255, 255, 255, 0.45)",
            },
          }}
        >
          Kelola dan perbarui informasi profil serta status akademik{" "}
          <strong>siswa</strong> dengan <strong>mudah</strong> di sini.
        </Typography>
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: 56,
            height: 3,
            mt: 2.25,
            mx: "auto",
            borderRadius: "999px",
            bgcolor: "rgba(255, 255, 255, 0.6)",
          }}
        />
      </Box>

      <Card
        sx={{
          p: { xs: 2.5, sm: 4 },
          border: "1px solid #e2e8f0",
          borderRadius: "16px",
          boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            rowGap: { xs: 2.5, sm: 3.5 },
            columnGap: { xs: 0, sm: 6 },
          }}
        >
          <DetailItem icon={<PersonOutlinedIcon />} label="Nama Lengkap">
            <Typography sx={valueSx}>{student.name}</Typography>
          </DetailItem>

          <DetailItem icon={<BadgeOutlinedIcon />} label="NIS">
            <Typography sx={valueSx}>{student.nis}</Typography>
          </DetailItem>

          <DetailItem icon={<SchoolOutlinedIcon />} label="Kelas">
            <Typography sx={valueSx}>{student.kelas}</Typography>
          </DetailItem>

          <DetailItem icon={<WcOutlinedIcon />} label="Jenis Kelamin">
            <Typography sx={valueSx}>{genderLabel(student.gender)}</Typography>
          </DetailItem>

          <DetailItem icon={<VerifiedUserOutlinedIcon />} label="Status">
            <Chip
              label={student.status}
              size="small"
              sx={{
                mt: 0.5,
                fontSize: 12,
                fontWeight: 600,
                bgcolor: isAktif ? "#56c780" : "#ef4444",
                color: "#ffffff",
              }}
            />
          </DetailItem>
        </Box>
      </Card>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", sm: "row" },
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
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
            width: { xs: "100%", sm: "auto" },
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
            width: { xs: "100%", sm: "auto" },
          }}
        >
          Ubah
        </Button>
      </Box>

      <StudentFormdialog
        key={formKey}
        open={dialogOpen}
        student={student}
        checkNisTaken={checkNisTaken}
        onClose={() => setDialogOpen(false)}
        onSave={(data) => updateStudent(currentStudent.id, data)}
      />
    </Stack>
  );
}
