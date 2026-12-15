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
  labelKembali?: string;
  hasilSoal?: (boolean | null)[];
  judulLatihan?: string;
  siswaNama?: string;
  akurasiBloom?: Record<string, number>;
  final?: boolean;
  onKembali?: () => void;
  onUlangi?: () => void;
  onPeringkat?: () => void;
}

export default function HasilJawaban({
  nomor = 3,
  total = 10,
  benar = true,
  poinDapat = 10,
  waktuDetik = 6,
  peringkat = 2,
  totalPoin = 0,
  pembahasan = "S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110",
  labelKembali = "Kembali ke soal (simulasi)",
  hasilSoal = [],
  judulLatihan = "Barisan dan deret",
  siswaNama = "Wica",
  akurasiBloom,
  final = false,
  onKembali,
  onUlangi,
  onPeringkat,
}: HasilJawabanProps) {
  // Total poin dihitung dari total akhir dikurangi poin yang baru diperoleh.
  const awal = totalPoin - (benar ? poinDapat : 0);
  const nomorSalah = hasilSoal.flatMap((status, index) => status === false ? [index + 1] : []);
  const jumlahBenar = hasilSoal.filter((status) => status === true).length;
  const aksiUtama = final && nomorSalah.length > 0 ? onUlangi : onKembali;
  const labelUtama =
    final && nomorSalah.length > 0 ? "Ulangi latihan" : labelKembali;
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
      <header className="hj-header">
        <h1 id="hj-judul">Hasil latihan</h1>
        <button type="button" className="hj-close" aria-label="Tutup hasil" onClick={onKembali} disabled={!onKembali}>×</button>
      </header>

      <div className={`hj-ringkasan ${benar ? "" : "hj-salah"}`} role="status" aria-live="polite">
        <div className="hj-skala">
          <div className="hj-skala-isi">
            <strong>{poinTampil}</strong>
          </div>
        </div>
        <div className="hj-ringkasan-teks">
          <h2>
            {final ? `Latihan selesai, ${siswaNama}!` : benar ? `Bagus, ${siswaNama}!` : `Coba lagi, ${siswaNama}!`}
          </h2>
          <p>{final ? judulLatihan : benar ? judulLatihan : "Masih ada jawaban yang salah"}</p>
          <p>
            {final
              ? `Skor akhir: ${totalPoin} poin · ${jumlahBenar}/${total} benar`
              : benar
                ? `+${poinDapat} poin dalam ${waktuDetik} detik`
                : "0 poin · Pelajari pembahasannya"}
          </p>
        </div>
      </div>

      <div className="hj-level">
        <h2>Per level berpikir</h2>
        {(akurasiBloom
          ? Object.entries(akurasiBloom)
          : [["C1-C2", 100], ["C3", 75], ["C4", 50]] as [string, number][]
        ).map(([level, akurasi], index) => (
          <div className="hj-level-row" key={level}>
            <span>{level}</span>
            <div><i className={index === 1 ? "biru" : index > 1 ? "oranye" : ""} style={{ width: `${akurasi}%` }} /></div>
            <b>{akurasi}%</b>
          </div>
        ))}
      </div>

      <div className="hj-pesan">
        <span>!</span>
        <p>
          <b>{nomorSalah.length > 0 ? `Ada ${nomorSalah.length} jawaban yang salah.` : "Semua jawabanmu benar!"}</b>
          <br />
          {nomorSalah.length > 0
            ? `Coba bahas ulang nomor ${nomorSalah.join(", ")} sebelum lanjut.`
            : "Pertahankan hasil bagusmu."}
        </p>
      </div>

      <div className="hj-jawaban">
        <h2>Jawabanmu</h2>
        <div className="hj-grid">
          {Array.from({ length: total }, (_, index) => index).map((index) => {
            const item = index + 1
            const status = hasilSoal[index]
            const statusClass = status === true ? "benar" : status === false ? "salah" : "belum"
            return (
            <button
              type="button"
              key={item}
              className={`${statusClass} ${item === nomor ? "aktif" : ""}`}
              disabled
            >
              {item}
            </button>
            )
          })}
        </div>
      </div>

      <button type="button" className="hj-utama" onClick={aksiUtama} disabled={!aksiUtama}>
        {labelUtama}
      </button>
      <div className="hj-kaki">
        <button type="button" onClick={onKembali}>{final ? "Kembali ke latihan" : "Lihat pembahasan"}</button>
        <button type="button" onClick={onPeringkat} disabled={!onPeringkat}>Peringkat</button>
      </div>
    </section>
  );
}
