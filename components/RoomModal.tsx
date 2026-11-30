import { useEffect, useState } from 'react'

interface Props {
  onClose: () => void
  onSubmit: (kode: string) => void
}

// Render komponen ini hanya saat modal terbuka, supaya input otomatis kosong
export default function RoomModal({ onClose, onSubmit }: Props) {
  const [kode, setKode] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const kirim = () => {
    if (kode.length !== 6) {
      setError('Kode harus 6 karakter.')
      return
    }
    onSubmit(kode.toUpperCase())
  }

  return (
    <div
      className="modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="judul-room">
        <h3 id="judul-room">Masukkan kode room</h3>
        <p>Kode ada di smartboard kelas, terdiri dari 6 karakter.</p>
        <input
          autoFocus
          value={kode}
          maxLength={6}
          placeholder="ABC123"
          autoComplete="off"
          aria-label="Kode room"
          onChange={(e) => {
            setKode(e.target.value.replace(/[^a-z0-9]/gi, ''))
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') kirim()
          }}
        />
        <div className="err">{error}</div>
        <div className="row">
          <button className="btn alt" onClick={onClose}>
            Batal
          </button>
          <button className="btn" onClick={kirim}>
            Masuk room
          </button>
        </div>
      </div>
    </div>
  )
}
