const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api').replace(/\/+$/, '')

interface ApiResponse<T> {
  data: T | null
  pesan: string
}

export interface Siswa {
  id: number
  nama: string
  kelas: string
  tim: string
}

export interface SesiKelas {
  id: number
  nama: string
  template: string
  mode: string
  kodeRoom: string
  mulaiAt: string | null
  kuisJudul: string
}

export interface BerandaSiswa {
  siswa: Siswa
  sesiBerlangsung: SesiKelas[]
  statistik: {
    jumlahJawaban: number
    akurasi: number
    latihanSelesai: number
    sesiDiikuti: number
    poinSesi: number
  }
  latihanTerakhir: Array<{
    percobaanId: number
    kuisId: number
    kuisJudul: string
    skor: number
    mulaiAt: string
    selesaiAt: string
  }>
}

export interface LatihanTersedia {
  id: number
  judul: string
  mapel: string
  bab: string
  kelasSasaran: string | null
  jumlahSoal: number
  skorTerakhir: number | null
}

export interface SoalLatihan {
  id: number
  tipe: 'pilihan_ganda' | 'benar_salah' | 'isian'
  teks: string
  bloom: string
  durasiDetik: number
  opsi: Array<{ id: number; huruf: string; teks: string }>
}

export interface PercobaanLatihan {
  percobaanId: number
  kuisId: number
  kuisJudul: string
  soal: SoalLatihan[]
}

export interface HasilJawabanApi {
  benar: boolean
  kunciHuruf: string | null
  kunciTeks: string
  pembahasan: string
  poin: number
  percobaanSelesai: boolean
}

export interface HasilLatihanApi {
  percobaanId: number
  kuisId: number
  kuisJudul: string
  skor: number
  selesai: boolean
  jumlahSoal: number
  jumlahDijawab: number
  jumlahBenar: number
  akurasi: number
  akurasiBloom: Record<string, number>
  nomorSalah: number[]
  belumDijawab: number[]
}

export interface PeringkatSiswa {
  peringkat: number
  id: number
  nama: string
  tim: string
  poin: number
  saya: boolean
}

export interface PeringkatTim {
  peringkat: number
  tim: string
  poin: number
  jumlahSiswa: number
}

export interface PeringkatApi {
  periode: 'minggu' | 'bulan'
  siswa: PeringkatSiswa[]
  tim: PeringkatTim[]
}

async function request<T>(
  path: string,
  options: { token?: string; method?: 'GET' | 'POST'; body?: unknown } = {},
): Promise<T> {
  const headers: Record<string, string> = {}
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (options.token) headers.Authorization = `Bearer ${options.token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })

  let parsed: unknown
  try {
    parsed = await response.json()
  } catch {
    throw new Error(`API mengembalikan respons tidak valid (HTTP ${response.status}).`)
  }

  if (!parsed || typeof parsed !== 'object' || !('data' in parsed) || !('pesan' in parsed)) {
    throw new Error(`API mengembalikan format respons yang tidak dikenal (HTTP ${response.status}).`)
  }
  const result = parsed as ApiResponse<T>
  if (!response.ok || result.data === null) {
    throw new Error(typeof result.pesan === 'string' && result.pesan
      ? result.pesan
      : `Permintaan API gagal (HTTP ${response.status}).`)
  }

  return result.data
}

export function masuk(kodeKelas: string, nis: string) {
  return request<{ token: string; siswa: Siswa }>('/mobile/masuk', {
    method: 'POST',
    body: { kodeKelas, nis },
  })
}

export function ambilBeranda(token: string) {
  return request<BerandaSiswa>('/mobile/beranda', { token })
}

export function ambilLatihan(token: string) {
  return request<LatihanTersedia[]>('/mobile/latihan', { token })
}

export function mulaiLatihan(token: string, kuisId: number) {
  return request<PercobaanLatihan>(`/mobile/latihan/${kuisId}/mulai`, {
    token,
    method: 'POST',
    body: {},
  })
}

export function kirimJawaban(
  token: string,
  percobaanId: number,
  jawaban: {
    soalId: number
    opsiId?: number
    isian?: string
    waktuMs: number
    yakin?: 'ragu' | 'cukup' | 'yakin'
  },
) {
  return request<HasilJawabanApi>(`/mobile/latihan/percobaan/${percobaanId}/jawab`, {
    token,
    method: 'POST',
    body: jawaban,
  })
}

export function ambilHasilLatihan(token: string, percobaanId: number) {
  return request<HasilLatihanApi>(`/mobile/latihan/percobaan/${percobaanId}/hasil`, { token })
}

export function ambilPeringkat(token: string, periode: 'minggu' | 'bulan') {
  return request<PeringkatApi>(`/mobile/peringkat?periode=${periode}`, { token })
}

export function gabungSesi(token: string, kodeRoom: string) {
  return request<{
    sesi: { id: number; nama: string; template: string; mode: string; status: string; kodeRoom: string; jumlahSoal: number; kuisJudul: string }
    peserta: { tim: string; poin: number }
  }>('/mobile/sesi/gabung', {
    token,
    method: 'POST',
    body: { kodeRoom },
  })
}

export function pesanGalat(error: unknown) {
  return error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak diketahui.'
}
