# Sistem desain

## Identitas

Logo buku terbuka dengan kilau memakai public/logo.svg. Wordmark menyatukan Belajar berwarna tinta dan Pas berwarna indigo. Font Plus Jakarta Sans Variable berasal dari paket lokal Fontsource.

| Peran | Warna | Pemakaian |
| --- | --- | --- |
| Tinta | #131A35 | Judul dan label utama |
| Teks pendukung | #56617A | Paragraf |
| Indigo | #5146E5 | Aksi utama dan skor Visual |
| Teal | #0D9488 | Aksen dan skor Auditori |
| Amber | #F59E0B | Skor Kinestetik |
| Latar | #F7F8FF | Kuis, manfaat dan FAQ |

## Tata letak dan interaksi

Lebar konten maksimal 1160 px atau 88% layar. Panel kuis maksimal 690 px. Di bawah 768 px, diagram berada di bawah judul dan kartu tersusun vertikal. Di bawah 640 px, CTA bawah muncul setelah hero terlewati dan menghilang ketika penutup masuk layar.

Gunakan body 16 px, deskripsi hero desktop 18 px, judul berbobot 800, dan teks metadata lebih kecil. Tombol minimal 48 px. Pertahankan ring fokus teal, teks pada setiap kategori, dan indikator centang ketika meninjau jawaban. Jangan menyampaikan makna hanya melalui warna. Dialog dapat ditutup dengan Escape. Hormati prefers-reduced-motion.

Aturan komponen ada di src/index.css. Kelas utilitas Tailwind mengatur tata letak sederhana. Gunakan ikon Lucide konsisten dan hindari gambar yang memuat teks UI. Untuk menukar diagram, lihat [prompt ilustrasi](docs/PROMPT-ILUSTRASI.md).

