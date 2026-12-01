import { useEffect, useState } from "react";
import "./HasilJawaban.css";

export interface HasilJawabanProps {
  nomor?: number;
  total?: number;
  benar?: boolean;
  poinDapat?: number;
  waktuDetik?: number;
  peringkat?: number;
  totalPoin?: number;
  pembahasan?: string;
  catatan?: string;
  labelKembali?: string;
  onKembali?: () => void;
}

export default function HasilJawaban({
  nomor = 3,
  total = 10,
  benar = true,
  poinDapat = 120,
  waktuDetik = 6,
  peringkat = 2,
  totalPoin = 940,
  pembahasan = "S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110",
  catatan = "Soal berikutnya muncul saat guru melanjutkan di smartboard.",
  labelKembali = "Kembali ke soal (simulasi)",
  onKembali,
}: HasilJawabanProps) {
  // Total poin dihitung dari total akhir dikurangi poin yang baru diperoleh.
  const awal = totalPoin - (benar ? poinDapat : 0);
  const [poinTampil, setPoinTampil] = useState(awal);

  useEffect(() => {
    setPoinTampil(awal);

    const kurangGerak =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!benar || kurangGerak || typeof window === "undefined") {
      setPoinTampil(totalPoin);
      return;
    }

    if (typeof window.requestAnimationFrame !== "function") {
      setPoinTampil(totalPoin);
      return;
    }

    let raf = 0;
    const mulai = typeof performance !== "undefined" ? performance.now() : 0;
    const durasi = 900;
    const langkah = (t: number) => {
      const p = Math.min((t - mulai) / durasi, 1);
      setPoinTampil(
        Math.round(awal + (totalPoin - awal) * (1 - Math.pow(1 - p, 3)))
      );
      if (p < 1) raf = window.requestAnimationFrame(langkah);
    };

    raf = window.requestAnimationFrame((t) => langkah(t));
    return () => {
      if (typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(raf);
      }
    };
  }, [benar, awal, totalPoin]);

  return (
    <section className="hj-layar" aria-labelledby="hj-judul">
      <p className="hj-nomor">Soal {nomor} / {total}</p>

      <div className={`hj-status ${benar ? "" : "hj-salah"}`} role="status" aria-live="polite">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={benar ? "M5 13l4 4L19 7" : "M6 6l12 12M18 6L6 18"} />
        </svg>
        <h1 id="hj-judul">{benar ? "Benar!" : "Salah"}</h1>
        <p>
          +{benar ? poinDapat : 0} poin · menjawab dalam {waktuDetik} detik
        </p>
      </div>

      <div className="hj-baris">
        <div className="hj-kotak">
          <p className="hj-label">Peringkat</p>
          <p className="hj-nilai">#{peringkat}</p>
        </div>
        <div className="hj-kotak">
          <p className="hj-label">Total poin</p>
          <p className="hj-nilai hj-poin">{poinTampil}</p>
        </div>
      </div>

      <div className="hj-kotak">
        <h2 className="hj-judul-kecil">Pembahasan</h2>
        <p className="hj-isi">{pembahasan}</p>
      </div>

      <div className="hj-kaki">
        <p>{catatan}</p>
        <button type="button" className="hj-tombol" onClick={onKembali} disabled={!onKembali}>
          {labelKembali}
        </button>
      </div>
    </section>
  );
}
