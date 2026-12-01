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
      slotProps={{ paper: { sx: { borderRadius: "20px" } } }}
    >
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
        Hapus Siswa
      </DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ fontSize: 13, color: "#64748b" }}>
          Yakin ingin menghapus data <strong>{student?.name}</strong> (NIS{" "}
          {student?.nis})? Tindakan ini tidak bisa dibatalkan.
        </DialogContentText>
      </DialogContent>

      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          pb: { xs: 2, sm: 2.5 },
          pt: { xs: 1.5, sm: 2 },
          gap: 1.5,
          flexDirection: { xs: "column-reverse", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          "& > :not(style) + :not(style)": { ml: 0 },
        }}
      >
        <Button onClick={onClose} sx={{ width: { xs: "100%", sm: "auto" } }}>
          Batal
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            width: { xs: "100%", sm: "auto" },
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
