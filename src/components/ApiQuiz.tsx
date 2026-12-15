import { useEffect, useRef, useState } from 'react'
import {
  ambilHasilLatihan,
  kirimJawaban,
  pesanGalat,
} from '../services/dolanApi'
import type {
  HasilJawabanApi,
  HasilLatihanApi,
  PercobaanLatihan,
} from '../services/dolanApi'
import HasilJawaban from './HasilJawaban'

interface ApiQuizProps {
  token: string
  percobaan: PercobaanLatihan
  namaSiswa: string
  onExit: () => void
  onRetry: () => void
  onAnswerSound: (benar: boolean) => void
  onPeringkat: () => void
}

export default function ApiQuiz({
  token,
  percobaan,
  namaSiswa,
  onExit,
  onRetry,
  onAnswerSound,
  onPeringkat,
}: ApiQuizProps) {
  const [nomor, setNomor] = useState(0)
  const [hasilSoal, setHasilSoal] = useState<(boolean | null)[]>(() => percobaan.soal.map(() => null))
  const [sisaWaktu, setSisaWaktu] = useState(percobaan.soal[0]?.durasiDetik ?? 0)
  const [keyakinan, setKeyakinan] = useState<'ragu' | 'cukup' | 'yakin' | ''>('')
  const [jawabanIsian, setJawabanIsian] = useState('')
  const [opsiTerpilih, setOpsiTerpilih] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<HasilJawabanApi | null>(null)
  const [hasil, setHasil] = useState<HasilLatihanApi | null>(null)
  const [galat, setGalat] = useState('')
  const [mengirim, setMengirim] = useState(false)
  const mulaiWaktu = useRef(performance.now())
  const sudahDikirim = useRef(false)
  const timerLanjut = useRef<number | undefined>(undefined)
  const soal = percobaan.soal[nomor]
  const terakhir = nomor === percobaan.soal.length - 1

  useEffect(() => {
    mulaiWaktu.current = performance.now()
    setSisaWaktu(soal.durasiDetik)
    setKeyakinan('')
    setJawabanIsian('')
    setOpsiTerpilih(null)
    setFeedback(null)
    setGalat('')
    sudahDikirim.current = false
    return () => {
      if (timerLanjut.current !== undefined) window.clearTimeout(timerLanjut.current)
    }
  }, [nomor, soal])

  useEffect(() => {
    if (feedback || mengirim) return
    const interval = window.setInterval(() => {
      setSisaWaktu((waktu) => Math.max(0, waktu - 1))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [feedback, mengirim, nomor])

  const muatHasil = async () => {
    try {
      const hasilApi = await ambilHasilLatihan(token, percobaan.percobaanId)
      setHasil(hasilApi)
      setGalat('')
    } catch (error) {
      setGalat(`Jawaban sudah tersimpan, tetapi hasil belum dapat dimuat: ${pesanGalat(error)}`)
    }
  }

  const kirim = async (opsiId?: number) => {
    if (sudahDikirim.current || mengirim) return
    if (soal.tipe === 'isian' && !jawabanIsian.trim()) {
      setGalat('Isi jawaban terlebih dahulu.')
      return
    }

    setMengirim(true)
    setGalat('')
    try {
      const respons = await kirimJawaban(token, percobaan.percobaanId, {
        soalId: soal.id,
        ...(soal.tipe === 'isian' ? { isian: jawabanIsian.trim() } : { opsiId }),
        waktuMs: Math.max(0, Math.round(performance.now() - mulaiWaktu.current)),
        ...(keyakinan ? { yakin: keyakinan } : {}),
      })
      sudahDikirim.current = true
      setFeedback(respons)
      setHasilSoal((status) => status.map((nilai, index) => index === nomor ? respons.benar : nilai))
      onAnswerSound(respons.benar)

      if (respons.percobaanSelesai || terakhir) {
        await muatHasil()
      } else {
        timerLanjut.current = window.setTimeout(() => setNomor((nilai) => nilai + 1), 1200)
      }
    } catch (error) {
      setGalat(pesanGalat(error))
    } finally {
      setMengirim(false)
    }
  }

  if (!soal) {
    return <section className="screen quiz-screen"><div className="api-error" role="alert">API tidak mengembalikan soal untuk latihan ini.</div></section>
  }

  if (hasil) {
    return (
      <section className="screen quiz-screen">
        <HasilJawaban
          nomor={nomor + 1}
          total={hasil.jumlahSoal}
          benar={feedback?.benar ?? false}
          poinDapat={feedback?.poin ?? 0}
          waktuDetik={soal.durasiDetik - sisaWaktu}
          totalPoin={hasil.skor}
          hasilSoal={hasilSoal}
          judulLatihan={hasil.kuisJudul}
          siswaNama={namaSiswa}
          akurasiBloom={hasil.akurasiBloom}
          final
          pembahasan={feedback?.pembahasan}
          labelKembali="Kembali ke latihan"
          onKembali={onExit}
          onUlangi={onRetry}
          onPeringkat={onPeringkat}
        />
      </section>
    )
  }

  return (
    <section className="screen quiz-screen">
      <div className="quiz-card">
        <div className="quiz-meta">
          <button type="button" aria-label="Kembali" onClick={onExit}>‹</button>
          <div className="quiz-keterangan">
            <b>{percobaan.kuisJudul}</b>
            <small>Soal {nomor + 1} dari {percobaan.soal.length}</small>
          </div>
        </div>
        <div
          className="quiz-progress"
          style={{ gridTemplateColumns: `repeat(${percobaan.soal.length}, minmax(0, 1fr))` }}
          aria-label={`Soal ${nomor + 1} dari ${percobaan.soal.length}`}
        >
          {percobaan.soal.map((_, index) => (
            <i key={index} className={index < nomor ? 'done' : index === nomor ? 'now' : ''} />
          ))}
        </div>
        <div className="quiz-meta">
          <span>Latihan mandiri</span>
          <span style={{ marginLeft: 'auto', color: 'var(--danger)' }}>
            {sisaWaktu === 0 ? 'Waktu habis' : `${sisaWaktu} dtk`}
          </span>
        </div>
        <h1>{soal.teks}</h1>
        {soal.tipe === 'isian' ? (
          <div className="quiz-options">
            <input
              className="quiz-input"
              value={jawabanIsian}
              aria-label="Jawaban"
              disabled={Boolean(feedback) || mengirim}
              onChange={(event) => setJawabanIsian(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') void kirim()
              }}
            />
            <button type="button" className="quiz-option" disabled={Boolean(feedback) || mengirim} onClick={() => void kirim()}>
              Kirim jawaban
            </button>
          </div>
        ) : (
          <div className="quiz-options">
            {soal.opsi.map((opsi) => {
              const status = feedback && opsi.huruf === feedback.kunciHuruf
                ? 'benar'
                : feedback && opsi.id === opsiTerpilih && !feedback.benar
                  ? 'salah'
                  : ''
              return (
                <button
                  type="button"
                  key={opsi.id}
                  className={`quiz-option ${status}`}
                  onClick={() => {
                    setOpsiTerpilih(opsi.id)
                    void kirim(opsi.id)
                  }}
                  disabled={Boolean(feedback) || mengirim}
                >
                  <span>{opsi.huruf}</span>
                  {opsi.teks}
                </button>
              )
            })}
          </div>
        )}
        {galat && (
          <div className="api-error" role="alert">
            {galat}
            {feedback && terakhir && <button type="button" onClick={() => void muatHasil()}>Muat hasil lagi</button>}
          </div>
        )}
        {sisaWaktu === 0 && !feedback && (
          <div className="quiz-feedback" role="status">
            Waktu habis. API DOLAN tidak menerima jawaban kosong; pilih jawaban untuk melanjutkan.
          </div>
        )}
        {feedback && (
          <div className="quiz-feedback" role="status">
            <strong>{feedback.benar ? `Benar · +${feedback.poin} poin` : 'Jawaban belum tepat'}</strong>
            <p>{feedback.pembahasan || `Jawaban benar: ${feedback.kunciTeks}`}</p>
          </div>
        )}
        {!feedback && (
          <div className="quiz-confidence">
            <p>Seberapa yakin dengan jawabanmu?</p>
            <div className="choices">
              {([
                ['ragu', 'Ragu'],
                ['cukup', 'Cukup yakin'],
                ['yakin', 'Yakin'],
              ] as const).map(([nilai, label]) => (
                <button
                  type="button"
                  key={nilai}
                  className={keyakinan === nilai ? 'active' : ''}
                  onClick={() => setKeyakinan(nilai)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="quiz-actions">
          <button type="button" className="prev" disabled>{mengirim ? 'Menyimpan jawaban…' : `${hasilSoal.filter((status) => status !== null).length} jawaban tersimpan`}</button>
          {feedback && terakhir && !hasil && (
            <button type="button" className="next ready" onClick={() => void muatHasil()}>Muat hasil</button>
          )}
        </div>
      </div>
    </section>
  )
}
