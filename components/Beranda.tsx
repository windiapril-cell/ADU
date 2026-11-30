import { useState } from 'react'
import { LATIHAN, USER } from '../data'
import type { Screen } from '../types'
import { IconArrow, IconBell, IconQr } from './Icons'
import RoomModal from './RoomModal'

interface Props {
  onToast: (pesan: string) => void
  onNavigate: (layar: Screen) => void
}

export default function Beranda({ onToast, onNavigate }: Props) {
  const [bellRead, setBellRead] = useState(false)
  const [siswa, setSiswa] = useState(18)
  const [joined, setJoined] = useState(false)
  const [roomOpen, setRoomOpen] = useState(false)

  const gabung = () => {
    if (joined) {
      onToast('Kamu sudah bergabung')
      return
    }
    setJoined(true)
    setSiswa((n) => n + 1)
    onToast('Kamu bergabung ke Speed Clash!')
    // onNavigate('speedclash') // ← sambungkan ke layar game nanti
  }

  return (
    <section className="screen with-nav">
      <div className="content">
        <div className="top">
          <div className="avatar">{USER.nama.slice(0, 2).toUpperCase()}</div>
          <div className="who">
            <small>{USER.kelas}</small>
            <b>Hai, {USER.nama}</b>
          </div>
          <button
            className={`bell ${bellRead ? 'read' : ''}`}
            aria-label="Notifikasi"
            onClick={() => {
              setBellRead(true)
              onToast('Tidak ada notifikasi baru')
            }}
          >
            <IconBell />
            <span className="dot" />
          </button>
        </div>

        <div className="live">
          <div className="st">Sedang berlangsung di kelasmu</div>
          <h2>
            Speed Clash
            <br />
            Matematika · Bab 3
          </h2>
          <p>[Nama Guru] · {siswa} siswa sudah bergabung</p>
          <button className="join" onClick={gabung}>
            {joined ? 'Sudah bergabung' : 'Gabung sekarang'}
            <span className="go">
              <IconArrow />
            </span>
          </button>
        </div>

        <button className="room" onClick={() => setRoomOpen(true)}>
          <span className="ic">
            <IconQr />
          </span>
          <span>
            <b>Punya kode room?</b>
            <small>Ketik kode atau pindai QR di smartboard</small>
          </span>
          <span className="ar">
            <IconArrow />
          </span>
        </button>

        <div className="stats">
          <div className="stat">
            <small>Poin minggu ini</small>
            <b>940</b>
            <div className="pb"><i style={{ width: '70%', background: 'var(--orange)' }} /></div>
            <em className="up">+20%</em>
          </div>
          <div className="stat">
            <small>Peringkat kelas</small>
            <b>#2</b>
            <div className="pb"><i style={{ width: '94%', background: 'var(--teal)' }} /></div>
            <em>dari 32</em>
          </div>
          <div className="stat">
            <small>Akurasi</small>
            <b>78%</b>
            <div className="pb"><i style={{ width: '78%', background: 'var(--blue)' }} /></div>
            <em>4 hari beruntun</em>
          </div>
        </div>

        <div className="sec">
          <h3>Latihan mandiri</h3>
          <button onClick={() => onNavigate('latihan')}>Semua</button>
        </div>
        <div className="list">
          {LATIHAN.map((l) => (
            <div className="ex" key={l.judul}>
              <div className={`chip ${l.warna}`}>{l.bab}</div>
              <div className="t">
                <b>{l.judul}</b>
                <small>{l.info}</small>
              </div>
              <button
                className="play"
                onClick={() => {
                  onToast('Memulai: ' + l.judul)
                  // onNavigate('kuis') // ← sambungkan ke layar kuis nanti
                }}
              >
                Main
              </button>
            </div>
          ))}
        </div>
      </div>

      {roomOpen && (
        <RoomModal
          onClose={() => setRoomOpen(false)}
          onSubmit={(kode) => {
            setRoomOpen(false)
            onToast('Masuk ke room ' + kode)
          }}
        />
      )}
    </section>
  )
}
