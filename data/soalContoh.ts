export interface Soal {
  tanya: string
  pilihan: [string, string, string, string]
  benar: number // indeks jawaban benar: 0 = A, 1 = B, 2 = C, 3 = D
}

export const WAKTU_PER_SOAL = 60 // detik
export const JEDA_PEMBAHASAN = 2500 // ms sebelum soal berikutnya

// Data contoh. Nanti ganti dengan soal dari server / guru.
export const DAFTAR_SOAL: Soal[] = [
  { tanya: 'Hasil dari 12 × 8 adalah ...', pilihan: ['86', '96', '106', '98'], benar: 1 },
  { tanya: 'Bilangan prima terkecil adalah ...', pilihan: ['0', '1', '2', '3'], benar: 2 },
  {
    tanya: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
    pilihan: ['100', '110', '120', '90'],
    benar: 1,
  },
  { tanya: 'Akar kuadrat dari 144 adalah ...', pilihan: ['11', '12', '13', '14'], benar: 1 },
  { tanya: 'Hasil dari 3² + 4² adalah ...', pilihan: ['7', '12', '25', '49'], benar: 2 },
  { tanya: 'Suku ke-5 barisan 3, 7, 11, ... adalah ...', pilihan: ['17', '19', '21', '23'], benar: 1 },
  { tanya: '25% dari 360 adalah ...', pilihan: ['60', '80', '90', '120'], benar: 2 },
  { tanya: 'Keliling persegi dengan sisi 9 cm adalah ...', pilihan: ['18 cm', '27 cm', '36 cm', '81 cm'], benar: 2 },
  { tanya: 'KPK dari 6 dan 8 adalah ...', pilihan: ['12', '24', '36', '48'], benar: 1 },
  { tanya: 'Hasil dari 1/2 + 1/4 adalah ...', pilihan: ['1/6', '2/6', '3/4', '1'], benar: 2 },
]
