# Publikasi BelajarPas

Proyek siap dipasang pada root domain. Tidak memerlukan variabel lingkungan. Repo lokal memakai cabang main. Tidak ada target remote yang dikonfigurasi oleh proyek.

## Sebelum publikasi

1. Jalankan npm ci, npm test, npm run build dan npm run test:ui. Periksa screenshot di docs/screenshots.
2. Periksa git status. Pastikan tidak ada kredensial atau identitas pribadi di screenshot. File dist/, node_modules/, .env dan .vercel/ diabaikan.
3. Setelah siap menerbitkan, buat repository kosong di GitHub. Jika belum ada commit, jalankan git add . lalu git commit -m "feat: build BelajarPas quiz". Tambahkan origin dengan git remote add origin diikuti URL repository milikmu. Kirim lewat git push -u origin main.

## Konfigurasi Vercel

Impor repository dari akun yang sesuai. Pilih preset Vite, root direktori proyek, Node 24, instalasi npm ci, build npm run build dan output dist. File vercel.json menulis ulang tautan SPA ke index.html. Pertahankan file ini di root repository.

Periksa preview sebelum mempromosikan ke produksi. Buka /?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_kuis, mulai kuis lalu refresh /kuis. Selesaikan formulir dengan data contoh, refresh /hasil dan periksa log. Gunakan origin yang sama karena data lokal preview tidak berpindah ke domain produksi.

Jika versi baru bermasalah, promosikan deployment stabil sebelumnya dan periksa kompatibilitas kunci localStorage di ARCHITECTURE.md. Mengembalikan versi kode tidak menghapus data browser.

