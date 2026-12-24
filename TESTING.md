# Pengujian BelajarPas

Gunakan Node.js 24 atau lebih baru dengan dependensi terpasang.

| Perintah | Cakupan |
| --- | --- |
| npm test | Memeriksa jumlah soal, kelengkapan kategori, masukan invalid dan seluruh 3⁸ kombinasi skor |
| npm run build | TypeScript strict dan build Vite ke dist/ |
| npm run test:ui | Menjalankan preview dist/ di loopback, membuka Edge headless dengan Playwright Core dan memperbarui delapan PNG |

Jalankan build sebelum test:ui. Edge perlu sudah terpasang. Untuk Chrome di PowerShell, gunakan `$env:BROWSER_CHANNEL="chrome"` sebelum pengujian. CI GitHub menjalankan tes skor dan build saja.

Tes browser menggunakan lebar 360, 390, 430, 768, dan 1440 piksel dengan gerakan dikurangi. Pemeriksaan mencakup overflow horizontal, CTA bawah pada ponsel, refresh, koreksi jawaban, formulir kosong, submit, ketiadaan email di penyimpanan, salin, urutan log, UTM, muat ulang hasil dan ulangi kuis. Tes gagal bila ada error JavaScript atau permintaan di luar origin preview. Screenshot menggunakan lebar 390 dan 1440 di docs/screenshots/. Pengujian viewport ini tidak mencakup perangkat fisik atau Safari.

## Pemeriksaan manual tambahan

- Gunakan Tab, Enter dan Escape. Pastikan fokus terlihat dan dialog mengembalikan fokus ke tombol pembuka.
- Coba nama satu huruf dan email tanpa domain. Perbaiki keduanya dan lihat pesan menghilang.
- Untuk seri 3–3–2, pilih A, B, C, C, A, B, C, A. Hasil harus menampilkan Visual dan Auditori dengan tips Visual karena soal 8 adalah Kinestetik dan soal 1 Visual.
- Buka /hasil di profil browser baru. Aplikasi harus kembali ke beranda.
- Blokir penyimpanan situs dan akses clipboard. Pastikan ada peringatan saat menjawab dan ringkasan dapat disalin manual.
- Uji ulang dengan gerakan normal dan periksa CTA ketika menggulir hingga penutup.

