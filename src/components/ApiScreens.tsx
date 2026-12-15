import { useState } from 'react'
import type { BerandaSiswa, PeringkatApi, Siswa } from '../services/dolanApi'

function IconLatihan() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h6" /></svg>
}

function IconPeringkat() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>
}

function IconArrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

interface PaketLatihan {
  id: number
  kode: string
  bab: string
  mapel: string
  warna: 'orange' | 'green' | 'blue'
  judul: string
  info: string
  status: string
}

interface LatihanBawaan {
  id: string
  kode: string
  bab: string
  mapel: string
  warna: 'orange' | 'green' | 'blue'
  judul: string
  info: string
  status: string
}

export function ApiLatihan({
  latihan,
  latihanBawaan,
  onStart,
  onStartBawaan,
}: {
  latihan: PaketLatihan[]
  latihanBawaan: LatihanBawaan[]
  onStart: (latihan: PaketLatihan) => void
  onStartBawaan: (latihanId: string) => void
}) {
  const [filter, setFilter] = useState('Semua')
  const mapel = Array.from(new Set([
    ...latihanBawaan.map((item) => item.mapel),
    ...latihan.map((item) => item.mapel),
  ]))
  const terlihat = filter === 'Semua' ? latihan : latihan.filter((item) => item.mapel === filter)
  const bawaanTerlihat = filter === 'Semua'
    ? latihanBawaan
    : latihanBawaan.filter((item) => item.mapel === filter)
  const sorotan = terlihat.find((item) => item.status !== 'Selesai')

  return (
    <section className="latihan-screen">
      <h1>Latihan</h1>
      <p className="latihan-intro">Pilih latihan yang ingin dikerjakan.</p>
      <div className="latihan-tabs">
        {['Semua', ...mapel].map((pilihan) => (
          <button
            type="button"
            key={pilihan}
            className={filter === pilihan ? 'active' : ''}
            aria-pressed={filter === pilihan}
            onClick={() => setFilter(pilihan)}
          >
            {pilihan}
          </button>
        ))}
      </div>
      <h2 className="latihan-section-title">Semua latihan</h2>
      <div className="latihan-list">
        {bawaanTerlihat.map((item) => (
          <button
            type="button"
            className={`latihan-item ${item.warna}`}
            key={item.id}
            onClick={() => onStartBawaan(item.id)}
          >
            <span className="bab">{item.kode}</span>
            <span className="latihan-item-text">
              <b>{item.judul}</b>
              <small>{item.info}</small>
            </span>
            <span className={`latihan-status ${item.status === 'Selesai' ? 'done' : ''}`}>{item.status}</span>
          </button>
        ))}
        {bawaanTerlihat.length === 0 && (
          <div className="empty-state">Tidak ada soal bawaan ADU untuk mata pelajaran ini.</div>
        )}
      </div>
      <h2 className="latihan-section-title">Latihan lainnya</h2>
      {sorotan && (
        <div className="latihan-current">
          <span>Latihan tersedia</span>
          <h2>{sorotan.judul}</h2>
          <div className="latihan-progress"><i style={{ width: '0%' }} /></div>
          <p>{sorotan.info}</p>
          <button type="button" onClick={() => onStart(sorotan)}>Mulai latihan</button>
        </div>
      )}
      <div className="latihan-list">
        {terlihat.map((item) => (
          <button
            type="button"
            className={`latihan-item ${item.warna}`}
            key={item.id}
            onClick={() => onStart(item)}
          >
            <span className="bab">{item.kode}</span>
            <span className="latihan-item-text">
              <b>{item.judul}</b>
              <small>{item.info}</small>
            </span>
            <span className={`latihan-status ${item.status === 'Selesai' ? 'done' : ''}`}>{item.status}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function ApiPeringkat({
  siswa,
  peringkat,
  periode,
  memuat,
  onPeriodeChange,
}: {
  siswa: Siswa
  peringkat: PeringkatApi
  periode: 'minggu' | 'bulan'
  memuat: boolean
  onPeriodeChange: (periode: 'minggu' | 'bulan') => void
}) {
  const [kategori, setKategori] = useState<'siswa' | 'tim'>('siswa')
  const peserta = kategori === 'siswa' ? peringkat.siswa : peringkat.tim
  const podium = peserta.slice(0, 3)
  const peringkatSaya = peringkat.siswa.find((item) => item.saya)
  const kelasPoin = (poin: number) => `${poin} poin`

  return (
    <section className="peringkat-screen">
      <div className="peringkat-head">
        <h1>Peringkat</h1>
        <small>{siswa.kelas}</small>
      </div>
      <div className="peringkat-tabs">
        <button type="button" className={kategori === 'siswa' ? 'active' : ''} onClick={() => setKategori('siswa')}>Siswa</button>
        <button type="button" className={kategori === 'tim' ? 'active' : ''} onClick={() => setKategori('tim')}>Tim</button>
      </div>
      <div className="periode-tabs" aria-label="Periode peringkat">
        {([
          ['minggu', 'Minggu ini'],
          ['bulan', 'Bulan ini'],
        ] as const).map(([nilai, label]) => (
          <button
            type="button"
            key={nilai}
            className={periode === nilai ? 'active' : ''}
            aria-pressed={periode === nilai}
            disabled={memuat}
            onClick={() => onPeriodeChange(nilai)}
          >
            {label}
          </button>
        ))}
      </div>
      {memuat ? (
        <div className="empty-state" role="status">Memuat peringkat…</div>
      ) : (
        <>
          <div className="podium">
            {[podium[1], podium[0], podium[2]].map((orang, index) => {
              const tempat = index === 0 ? 2 : index === 1 ? 1 : 3
              if (!orang) return null
              const nama = 'nama' in orang ? orang.nama : `Tim ${orang.tim}`
              const initials = nama.split(/\s+/).slice(0, 2).map((bagian) => bagian[0]).join('').toUpperCase()
              return (
                <div className={`podium-person ${tempat === 1 ? 'first' : tempat === 2 ? 'second' : 'third'}`} key={nama}>
                  <div className="person-avatar">{initials}</div>
                  <b>{nama}{'saya' in orang && orang.saya ? ' (kamu)' : ''}</b>
                  <small>{kelasPoin(orang.poin)}</small>
                  <em>{orang.peringkat}</em>
                </div>
              )
            })}
          </div>
          <div className="peringkat-list">
            {peserta.slice(3).map((orang) => {
              const nama = 'nama' in orang ? orang.nama : `Tim ${orang.tim}`
              const initials = nama.split(/\s+/).slice(0, 2).map((bagian) => bagian[0]).join('').toUpperCase()
              return (
                <div className="peringkat-row" key={`${kategori}-${orang.peringkat}`}>
                  <span className="rank-number">{orang.peringkat}</span>
                  <span className="initials">{initials}</span>
                  <span className="student-name">{nama}</span>
                  <span className="movement">{'jumlahSiswa' in orang ? orang.jumlahSiswa : ''}</span>
                  <b>{orang.poin}</b>
                </div>
              )
            })}
            {kategori === 'siswa' && peringkatSaya && peringkatSaya.peringkat > 3 && (
              <div className="peringkat-row me">
                <span className="rank-number">#{peringkatSaya.peringkat}</span>
                <span className="student-name">Kamu · Tim {peringkatSaya.tim}</span>
                <b>{peringkatSaya.poin}</b>
              </div>
            )}
            {peserta.length === 0 && <div className="empty-state">Belum ada data peringkat untuk periode ini.</div>}
          </div>
        </>
      )}
    </section>
  )
}

export function ApiProfil({
  siswa,
  dashboard,
  peringkat,
  onNavigate,
  onLogout,
}: {
  siswa: Siswa
  dashboard: BerandaSiswa
  peringkat: PeringkatApi
  onNavigate: (screen: 'latihan' | 'peringkat') => void
  onLogout: () => void
}) {
  const peringkatSaya = peringkat.siswa.find((item) => item.saya)
  return (
    <section className="profil-screen">
      <header className="profil-header"><h1>Profil</h1></header>
      <div className="profil-banner">
        <div className="profil-identitas">
          <div className="profil-avatar">{siswa.nama.slice(0, 2).toUpperCase()}</div>
          <div>
            <h2>{siswa.nama}</h2>
            <p>{siswa.kelas}<br />Tim {siswa.tim}</p>
          </div>
        </div>
        <span className="profil-label">Pelajar DOLAN</span>
      </div>
      <div className="profil-statistik">
        <div className="profil-stat"><small>Poin minggu ini</small><b>{peringkatSaya?.poin ?? 0}</b><em>dari API</em></div>
        <div className="profil-stat"><small>Peringkat</small><b>{peringkatSaya ? `#${peringkatSaya.peringkat}` : '—'}</b><em>dari {peringkat.siswa.length} siswa</em></div>
        <div className="profil-stat"><small>Akurasi</small><b>{dashboard.statistik.akurasi}%</b><em>{dashboard.statistik.jumlahJawaban} jawaban</em></div>
      </div>
      <h2 className="profil-subjudul">Informasi profil</h2>
      <div className="profil-detail">
        <div className="profil-detail-row"><span>Nama</span><b>{siswa.nama}</b></div>
        <div className="profil-detail-row"><span>Kelas</span><b>{siswa.kelas}</b></div>
        <div className="profil-detail-row"><span>Tim</span><b>{siswa.tim}</b></div>
        <div className="profil-detail-row"><span>Latihan selesai</span><b>{dashboard.statistik.latihanSelesai}</b></div>
        <div className="profil-detail-row"><span>Sesi diikuti</span><b>{dashboard.statistik.sesiDiikuti}</b></div>
      </div>
      <h2 className="profil-subjudul">Pintasan</h2>
      <div className="profil-pintasan">
        <button type="button" onClick={() => onNavigate('latihan')}><IconLatihan /> Latihan mandiri <span className="arrow"><IconArrow /></span></button>
        <button type="button" onClick={() => onNavigate('peringkat')}><IconPeringkat /> Lihat peringkat <span className="arrow"><IconArrow /></span></button>
      </div>
      <button type="button" className="profil-logout" onClick={onLogout}>Keluar</button>
    </section>
  )
}
