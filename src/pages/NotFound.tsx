import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

export default function NotFound() {
  return (
    <section className="students-card not-found">
      <div className="not-found-body">
        <span className="not-found-code">404</span>
        <h2 className="not-found-title">Halaman tidak ditemukan</h2>
        <p className="not-found-text">
          Alamat yang kamu buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Button
          component={Link}
          to="/"
          variant="contained"
          className="students-add-btn"
        >
          Kembali ke Dashboard
        </Button>
      </div>
    </section>
  );
}