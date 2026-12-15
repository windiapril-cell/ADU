# Integrasi API DOLAN

Frontend ADU menggunakan API siswa dari repository [dolan](https://github.com/uli-rizki/dolan):

- `POST /mobile/masuk` untuk autentikasi siswa dengan kode kelas dan NIS.
- `GET /mobile/beranda` dan `GET /mobile/peringkat` untuk profil/statistik.
- `GET /mobile/latihan`, `POST /mobile/latihan/:kuisId/mulai`, kirim jawaban ke `POST /mobile/latihan/percobaan/:id/jawab`, lalu baca hasil dari `GET /mobile/latihan/percobaan/:id/hasil`.
- `POST /mobile/sesi/gabung` untuk memvalidasi dan mendaftarkan siswa ke room enam digit.

Atur `VITE_API_BASE_URL` pada `.env.local` (contoh: `http://localhost:3000/api`). Jalankan API DOLAN sesuai README repository tersebut sebelum menjalankan ADU. Akun seed untuk pengujian: kode kelas `KLS-7Q2`, NIS `20261040`.

API saat ini hanya menyediakan pendaftaran siswa ke sesi room; endpoint siswa untuk mengambil soal dan mengirim jawaban Speed Clash belum tersedia. Karena itu ADU tidak memulai kuis room secara lokal. Timer kuis juga tidak mengirim jawaban kosong: API hanya menerima jawaban pilihan/isian, sehingga setelah waktu habis siswa tetap perlu memilih jawaban untuk melanjutkan.
