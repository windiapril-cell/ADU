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

export const SOAL_FUNGSI: Soal[] = [
  { tanya: 'Jika f(x) = 2x + 3, nilai f(4) adalah ...', pilihan: ['8', '10', '11', '14'], benar: 2 },
  { tanya: 'Jika f(x) = x - 5, nilai f(9) adalah ...', pilihan: ['3', '4', '5', '14'], benar: 1 },
  { tanya: 'Jika f(x) = 3x, nilai f(6) adalah ...', pilihan: ['9', '18', '21', '36'], benar: 1 },
  { tanya: 'Jika f(x) = x², nilai f(5) adalah ...', pilihan: ['10', '15', '20', '25'], benar: 3 },
  { tanya: 'Jika f(x) = 4x - 1, nilai f(3) adalah ...', pilihan: ['11', '12', '13', '15'], benar: 0 },
  { tanya: 'Jika f(x) = 2x, nilai x saat f(x) = 14 adalah ...', pilihan: ['6', '7', '12', '16'], benar: 1 },
  { tanya: 'Domain fungsi f(x) = x + 2 adalah ...', pilihan: ['Semua bilangan real', 'Hanya bilangan genap', 'Bilangan positif saja', 'Bilangan prima saja'], benar: 0 },
  { tanya: 'Jika f(x) = 5 - x, nilai f(2) adalah ...', pilihan: ['2', '3', '5', '7'], benar: 1 },
  { tanya: 'Jika f(x) = 2x + 1 dan f(a) = 9, nilai a adalah ...', pilihan: ['3', '4', '5', '8'], benar: 1 },
  { tanya: 'Jika f(x) = x² + 1, nilai f(3) adalah ...', pilihan: ['7', '9', '10', '12'], benar: 2 },
  { tanya: 'Pasangan berurutan yang merupakan fungsi harus memiliki ...', pilihan: ['Setiap domain tepat satu pasangan', 'Dua hasil untuk satu input', 'Hasil yang selalu sama', 'Domain tanpa anggota'], benar: 0 },
  { tanya: 'Jika f(x) = 3x + 2, nilai f(0) adalah ...', pilihan: ['0', '2', '3', '5'], benar: 1 },
]

export const SOAL_BIOLOGI: Soal[] = [
  { tanya: 'Bagian rangka yang melindungi otak adalah ...', pilihan: ['Tulang rusuk', 'Tulang tengkorak', 'Tulang paha', 'Tulang belakang'], benar: 1 },
  { tanya: 'Hubungan antartulang yang memungkinkan siku bergerak satu arah disebut sendi ...', pilihan: ['Peluru', 'Putar', 'Engsel', 'Geser'], benar: 2 },
  { tanya: 'Jaringan yang menghubungkan otot dengan tulang adalah ...', pilihan: ['Tendon', 'Ligamen', 'Kartilago', 'Sumsum'], benar: 0 },
  { tanya: 'Sel darah merah dibentuk terutama di ...', pilihan: ['Sumsum tulang', 'Paru-paru', 'Lambung', 'Pankreas'], benar: 0 },
  { tanya: 'Otot yang bekerja tanpa disadari dan terdapat pada organ dalam adalah ...', pilihan: ['Otot lurik', 'Otot polos', 'Otot rangka', 'Otot bisep'], benar: 1 },
  { tanya: 'Ketika lengan ditekuk, otot bisep akan ...', pilihan: ['Relaksasi', 'Berkontraksi', 'Berubah menjadi tulang', 'Tidak bergerak'], benar: 1 },
  { tanya: 'Fungsi tulang rusuk adalah melindungi ...', pilihan: ['Otak dan mata', 'Jantung dan paru-paru', 'Lambung dan usus', 'Tangan dan kaki'], benar: 1 },
  { tanya: 'Kelainan tulang akibat kekurangan kalsium sehingga tulang rapuh disebut ...', pilihan: ['Skoliosis', 'Osteoporosis', 'Lordosis', 'Rakitis'], benar: 1 },
  { tanya: 'Bagian rangka yang menjadi tempat melekatnya banyak otot dan melindungi jantung adalah ...', pilihan: ['Tengkorak', 'Tulang dada', 'Tulang jari', 'Tempurung lutut'], benar: 1 },
  { tanya: 'Sendi pada bahu memungkinkan gerakan ke banyak arah. Sendi tersebut adalah ...', pilihan: ['Engsel', 'Pelana', 'Peluru', 'Putar'], benar: 2 },
  { tanya: 'Zat yang memberikan kekuatan dan kekerasan pada tulang adalah ...', pilihan: ['Kalsium dan fosfat', 'Glukosa dan air', 'Oksigen dan nitrogen', 'Lemak dan protein'], benar: 0 },
  { tanya: 'Tulang rawan pada persendian berfungsi untuk ...', pilihan: ['Menghasilkan sel darah', 'Mengurangi gesekan antartulang', 'Menghubungkan otot ke tulang', 'Melindungi otak'], benar: 1 },
]

export const SOAL_SEJARAH: Soal[] = [
  { tanya: 'Organisasi Budi Utomo berdiri pada tahun ...', pilihan: ['1905', '1908', '1920', '1928'], benar: 1 },
  { tanya: 'Sumpah Pemuda diikrarkan pada tanggal ...', pilihan: ['20 Mei 1908', '17 Agustus 1945', '28 Oktober 1928', '10 November 1945'], benar: 2 },
  { tanya: 'Tokoh yang dikenal sebagai pendiri Sarekat Dagang Islam adalah ...', pilihan: ['Haji Samanhudi', 'Ki Hajar Dewantara', 'Soekarno', 'Mohammad Hatta'], benar: 0 },
  { tanya: 'Tiga Serangkai pendiri Indische Partij terdiri dari Douwes Dekker, Cipto Mangunkusumo, dan ...', pilihan: ['Wahidin Sudirohusodo', 'Suwardi Suryaningrat', 'Sutan Sjahrir', 'Ahmad Dahlan'], benar: 1 },
  { tanya: 'Tokoh yang dikenal sebagai pelopor emansipasi perempuan Indonesia adalah ...', pilihan: ['Dewi Sartika', 'Cut Nyak Dien', 'R.A. Kartini', 'Martha Christina Tiahahu'], benar: 2 },
  { tanya: 'Kongres Pemuda II menghasilkan ...', pilihan: ['Piagam Jakarta', 'Sumpah Pemuda', 'Proklamasi Kemerdekaan', 'Dekret Presiden'], benar: 1 },
  { tanya: 'Partai Nasional Indonesia (PNI) didirikan oleh Soekarno pada tahun ...', pilihan: ['1908', '1912', '1927', '1945'], benar: 2 },
  { tanya: 'Tujuan utama organisasi pergerakan nasional adalah ...', pilihan: ['Memajukan perjuangan menuju kemerdekaan', 'Mendukung penjajahan', 'Menguasai perdagangan dunia', 'Membentuk kerajaan baru'], benar: 0 },
]
