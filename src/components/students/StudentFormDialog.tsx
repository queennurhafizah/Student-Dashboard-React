import { useState } from "react";
import type { FormEvent } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import type { Student } from "@/data/student";
import type { StudentInput } from "@/context/StudentsProvider";
import Stack from "@mui/material/Stack";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    minHeight: 52,
    borderRadius: "12px",
    bgcolor: "#f8fafc",
    fontSize: 14,
    "& fieldset": { borderColor: "#e2e8f0" },
    "&:hover fieldset": { borderColor: "#cbd5e1" },
    "&.Mui-focused": { bgcolor: "#ffffff" },
    "&.Mui-focused fieldset": { borderColor: "#4f46e5", borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { fontSize: 14, color: "#64748b" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#4f46e5" },
  "& .MuiFormHelperText-root": { mt: "6px", fontSize: 12 },
};

type StudentFormDialogProps = {
  open: boolean;
  student?: Student | null;
  checkNisTaken: (nis: string) => string | null;
  onClose: () => void;
  onSave: (data: StudentInput) => Promise<void>;
};

type FormErrors = Partial<Record<"name" | "nis" | "kelas", string>>;

const emptyForm: StudentInput = {
  name: "",
  nis: "",
  kelas: "",
  gender: "L",
  status: "Aktif",
};

function validateForm(
  form: StudentInput,
  nisTakenBy: string | null,
): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim() === "") {
    errors.name = "Nama wajib diisi";
  }

  if (form.nis.trim() === "") {
    errors.nis = "NIS wajib diisi";
  } else if (nisTakenBy) {
    errors.nis = `NIS sudah dipakai oleh ${nisTakenBy}`;
  }

  if (form.kelas.trim() === "") {
    errors.kelas = "Kelas wajib diisi";
  }

  return errors;
}

export default function StudentFormDialog({
  open,
  student,
  checkNisTaken,
  onClose,
  onSave,
}: StudentFormDialogProps) {
  const [form, setForm] = useState<StudentInput>(() =>
    student
      ? {
          name: student.name,
          nis: student.nis,
          kelas: student.kelas,
          gender: student.gender,
          status: student.status,
        }
      : emptyForm,
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const isEdit = Boolean(student);

  function handleChange<K extends keyof StudentInput>(
    key: K,
    value: StudentInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "name" || key === "nis" || key === "kelas") {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleaned: StudentInput = {
      ...form,
      name: form.name.trim(),
      nis: form.nis.trim(),
      kelas: form.kelas.trim(),
    };

    const nisTakenBy = cleaned.nis ? checkNisTaken(cleaned.nis) : null;
    const newErrors = validateForm(cleaned, nisTakenBy);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    
    try {
      await onSave(cleaned);
      onClose();
    } catch (err) {
      setErrors({
        nis: err instanceof Error ? err.message : "Gagal menyimpan data siswa",
      });
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{ paper: { sx: { borderRadius: "20px" } } }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle
          sx={{
            pt: 3,
            pb: 0.5,
            px: 3,
            fontSize: 20,
            fontWeight: 700,
            color: "#0f172a",
          }}
        >
          {isEdit ? "Ubah Siswa" : "Tambah Siswa"}
        </DialogTitle>

        <DialogContent sx={{ pt: 1, pb: 2.5, px: { xs: 2, md: 3 } }}>
          <DialogContentText sx={{ mb: 2.5, fontSize: 13, color: "#64748b" }}>
            {isEdit
              ? "Perbarui data siswa. Field bertanda * wajib diisi."
              : "Isi data siswa baru dengan lengkap. Field bertanda * wajib diisi."}
          </DialogContentText>

          <Stack spacing={2}>
            <TextField
              sx={fieldSx}
              label="Nama"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              error={Boolean(errors.name)}
              helperText={errors.name}
              required
              fullWidth
            />
            <TextField
              sx={fieldSx}
              label="NIS"
              value={form.nis}
              onChange={(e) => handleChange("nis", e.target.value)}
              error={Boolean(errors.nis)}
              helperText={errors.nis}
              required
              fullWidth
            />
            <TextField
              sx={fieldSx}
              label="Kelas"
              value={form.kelas}
              onChange={(e) => handleChange("kelas", e.target.value)}
              error={Boolean(errors.kelas)}
              helperText={errors.kelas}
              required
              fullWidth
            />
            <TextField
              select
              sx={fieldSx}
              label="Jenis Kelamin"
              value={form.gender}
              onChange={(e) =>
                handleChange("gender", e.target.value as "L" | "P")
              }
              fullWidth
            >
              <MenuItem value="L">Laki-laki</MenuItem>
              <MenuItem value="P">Perempuan</MenuItem>
            </TextField>
            <TextField
              select
              sx={fieldSx}
              label="Status"
              value={form.status}
              onChange={(e) =>
                handleChange(
                  "status",
                  e.target.value as "Aktif" | "Tidak Aktif",
                )
              }
              fullWidth
            >
              <MenuItem value="Aktif">Aktif</MenuItem>
              <MenuItem value="Tidak Aktif">Tidak Aktif</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>

        <DialogActions
          sx={{
            px: { xs: 2, md: 3 },
            pb: { xs: 2, md: 2.5 },
            pt: { xs: 1.5, md: 2 },
            gap: 1.5,
            flexDirection: { xs: "column-reverse", md: "row" },
            alignItems: { xs: "stretch", md: "center" },
          }}
        >
          <Button onClick={onClose} sx={{ width: { xs: "100%", md: "auto" } }}>
            Batal
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{ width: { xs: "100%", md: "auto" } }}
          >
            Simpan
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
