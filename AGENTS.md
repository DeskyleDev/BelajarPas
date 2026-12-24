# Panduan agen BelajarPas

1. Baca ARCHITECTURE.md dan periksa git status sebelum mengedit. Pertahankan pekerjaan pengguna.
2. Gunakan npm dengan lockfile yang ada dan Node 24. Jalankan npm ci bila dependensi belum tersedia. Hindari mengedit dist atau node_modules.
3. Pertahankan UI bahasa Indonesia, delapan pertanyaan, tiga kategori dan akses tanpa login. Jaga email tetap di memori formulir. Jangan menambahkan layanan pelacakan nyata atau backend tanpa keputusan produk baru.
4. Ubah konten soal dan tips di src/data. Uji perubahan penilaian di tests/scoring.mjs. Impor modul TypeScript yang dijalankan Node dengan ekstensi .ts eksplisit.
5. Untuk perubahan visual, ikuti DESIGN_SYSTEM.md. Ilustrasi dari pengguna dapat dipasang sesuai docs/PROMPT-ILUSTRASI.md. Pertahankan diagram cadangan.
6. Jalankan npm test dan npm run build. Setelah perubahan UI jalankan npm run test:ui dan tinjau perubahan PNG. Perintah ini menulis ulang screenshot referensi.
7. Perbarui dokumentasi bila kontrak data, rute, perintah atau alur berubah. Laporkan hasil uji dan batas verifikasi. Publikasi memerlukan instruksi pengguna.

