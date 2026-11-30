export type Screen = 'splash' | 'beranda' | 'latihan' | 'peringkat' | 'profil'

export interface Latihan {
  bab: string
  warna: 'o' | 'g'
  judul: string
  info: string
}
