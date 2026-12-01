import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import type { Student } from "@/data/student";

type DeleteConfirmDialogProps = {
  open: boolean;
  student: Student | null;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteConfirmDialog({
  open,
  student,
  onClose,
  onConfirm,
}: DeleteConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { className: "student-dialog" } }}
    >
      <DialogTitle className="student-dialog-title">Hapus Siswa</DialogTitle>

      <DialogContent>
        <DialogContentText className="student-dialog-subtitle">
          Yakin ingin menghapus data <strong>{student?.name}</strong> (NIS{" "}
          {student?.nis})? Tindakan ini tidak bisa dibatalkan.
        </DialogContentText>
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
          onClick={onConfirm}
          variant="contained"
          sx={{
            width: { xs: "100%", md: "auto" },
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: "#dc2626",
            boxShadow: "none",
            "&:hover": { bgcolor: "#b91c1c", boxShadow: "none" },
          }}
        >
          Hapus
        </Button>
      </DialogActions>
    </Dialog>
  );
}
