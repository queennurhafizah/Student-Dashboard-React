import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import type { SchoolInfo, UserProfile } from "@/data/settings";
import { useSettings } from "@/context/SettingsProvider";

type UserKey = keyof UserProfile;
type SchoolKey = keyof SchoolInfo;

type Field<T> = {
  key: keyof T;
  label: string;
  type?: string;
  options?: string[];
  required?: boolean;
};

const userFields: Field<UserProfile>[] = [
  { key: "nama", label: "Nama Lengkap", required: true },
  { key: "email", label: "Email", type: "email", required: true },
  { key: "nip", label: "NIP" },
  { key: "telepon", label: "Nomor Telepon", type: "tel" },
  { key: "jabatan", label: "Jabatan" },
  { key: "password", label: "Password", type: "password", required: true },
];

const schoolFields: Field<SchoolInfo>[] = [
  { key: "namaSekolah", label: "Nama Sekolah", required: true },
  { key: "npsn", label: "NPSN" },
  { key: "tahunAjaran", label: "Tahun Ajaran", required: true },
  { key: "semester", label: "Semester", options: ["Ganjil", "Genap"] },
  { key: "emailSekolah", label: "Email Sekolah", type: "email" },
  { key: "teleponSekolah", label: "No. Telepon Sekolah", type: "tel" },
];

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

const cardSx = {
  p: { xs: 2, sm: 2.5 },
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
};

const gridSx = {
  display: "grid",
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    sm: "repeat(2, minmax(0, 1fr))",
  },
  gap: { xs: 2, sm: 2.5 },
};

type Errors = Partial<Record<string, string>>;

// Email kosong dianggap boleh, tetapi jika diisi harus berformat benar
function isValidEmail(value: string) {
  return value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <Box sx={{ pb: 2, mb: 2.5, borderBottom: "1px solid #e2e8f0" }}>
      <Typography
        component="h2"
        sx={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}
      >
        {title}
      </Typography>
      <Typography sx={{ mt: 0.5, fontSize: 13, color: "#64748b" }}>
        {desc}
      </Typography>
    </Box>
  );
}

export default function SettingsForm() {
  const { user, school, saveAll } = useSettings();

  const [userDraft, setUserDraft] = useState<UserProfile>(user);
  const [schoolDraft, setSchoolDraft] = useState<SchoolInfo>(school);
  const [errors, setErrors] = useState<Errors>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    setUserDraft(user);
    setSchoolDraft(school);
  }, [user, school]);

  const isDirty =
    JSON.stringify(userDraft) !== JSON.stringify(user) ||
    JSON.stringify(schoolDraft) !== JSON.stringify(school);

  function updateUser(key: UserKey, value: string) {
    setUserDraft((prev) => ({ ...prev, [key]: value }));
    setSavedAt(null);
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function updateSchool(key: SchoolKey, value: string) {
    setSchoolDraft((prev) => ({ ...prev, [key]: value }));
    setSavedAt(null);
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): Errors {
    const newErrors: Errors = {};

    if (userDraft.nama.trim() === "") newErrors.nama = "Nama wajib diisi";
    if (!isValidEmail(userDraft.email))
      newErrors.email = "Format email tidak valid";
    if (schoolDraft.namaSekolah.trim() === "")
      newErrors.namaSekolah = "Nama sekolah wajib diisi";
    if (schoolDraft.tahunAjaran.trim() === "")
      newErrors.tahunAjaran = "Tahun ajaran wajib diisi";
    if (!isValidEmail(schoolDraft.emailSekolah))
      newErrors.emailSekolah = "Format email tidak valid";
    if (userDraft.password.trim() === "")
      newErrors.password = "Password wajib diisi";

    return newErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const cleanUser: UserProfile = {
      ...userDraft,
      nama: userDraft.nama.trim(),
      email: userDraft.email.trim(),
    };
    const cleanSchool: SchoolInfo = {
      ...schoolDraft,
      namaSekolah: schoolDraft.namaSekolah.trim(),
      tahunAjaran: schoolDraft.tahunAjaran.trim(),
      emailSekolah: schoolDraft.emailSekolah.trim(),
    };

    try {
      await saveAll(cleanUser, cleanSchool);
      setUserDraft(cleanUser);
      setSchoolDraft(cleanSchool);
      setSavedAt(
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    } catch (error) {
      setErrors({
        form:
          error instanceof Error ? error.message : "Gagal menyimpan pengaturan",
      });
    }
  }

  function handleReset() {
    setUserDraft(user);
    setSchoolDraft(school);
    setErrors({});
    setSavedAt(null);
  }

  return (
    <Stack component="form" spacing={2.5} onSubmit={handleSubmit} noValidate>
      <Card sx={cardSx}>
        <SectionHeader
          title="Informasi Pengguna"
          desc="Data akun admin yang sedang login"
        />
        <Box sx={gridSx}>
          {userFields.map((field) => (
            <TextField
              key={String(field.key)}
              sx={fieldSx}
              label={field.required ? `${field.label} *` : field.label}
              type={field.type ?? "text"}
              value={userDraft[field.key as UserKey]}
              onChange={(e) => updateUser(field.key as UserKey, e.target.value)}
              error={Boolean(errors[String(field.key)])}
              helperText={errors[String(field.key)]}
              fullWidth
            />
          ))}
        </Box>
      </Card>

      <Card sx={cardSx}>
        <SectionHeader
          title="Informasi Sekolah"
          desc="Data identitas dan periode akademik sekolah"
        />
        <Box sx={gridSx}>
          {schoolFields.map((field) =>
            field.options ? (
              <TextField
                key={String(field.key)}
                select
                sx={fieldSx}
                label={field.label}
                value={schoolDraft[field.key as SchoolKey]}
                onChange={(e) =>
                  updateSchool(field.key as SchoolKey, e.target.value)
                }
                fullWidth
              >
                {field.options.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            ) : (
              <TextField
                key={String(field.key)}
                sx={fieldSx}
                label={field.required ? `${field.label} *` : field.label}
                type={field.type ?? "text"}
                value={schoolDraft[field.key as SchoolKey]}
                onChange={(e) =>
                  updateSchool(field.key as SchoolKey, e.target.value)
                }
                error={Boolean(errors[String(field.key)])}
                helperText={errors[String(field.key)]}
                fullWidth
              />
            ),
          )}
        </Box>
      </Card>

      {errors.form && <Alert severity="error">{errors.form}</Alert>}

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "flex-end",
          gap: 1.5,
        }}
      >
        {savedAt && (
          <Typography sx={{ fontSize: 13, color: "#059669", mr: "auto" }}>
            Tersimpan pukul {savedAt}
          </Typography>
        )}
        {!savedAt && isDirty && (
          <Typography sx={{ fontSize: 13, color: "#b45309", mr: "auto" }}>
            Ada perubahan belum disimpan
          </Typography>
        )}

        <Button
          type="button"
          onClick={handleReset}
          disabled={!isDirty}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            color: "#4f46e5",
            borderRadius: "12px",
            px: 2,
            py: 1.25,
            "&:hover": { bgcolor: "#eef2ff" },
          }}
        >
          Batal
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={!isDirty}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "12px",
            px: 2.5,
            py: 1.25,
            bgcolor: "#4f46e5",
            boxShadow: "none",
            width: { xs: "100%", sm: "auto" },
            "&:hover": { bgcolor: "#4338ca", boxShadow: "none" },
            "&.Mui-disabled": { bgcolor: "#c7d2fe", color: "#ffffff" },
          }}
        >
          Simpan Perubahan
        </Button>
      </Box>
    </Stack>
  );
}