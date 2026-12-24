# Arsitektur BelajarPas

## Tujuan dan batas sistem

Aplikasi React 18 berbasis TypeScript ini berjalan sebagai SPA di browser. Vite mengemas modul, CSS Tailwind, ikon Lucide, dan font lokal menjadi situs statis di dist/. Tidak ada proses server aplikasi atau integrasi eksternal. Hasil adalah refleksi kebiasaan berdasarkan delapan pilihan pengguna. Hindari klaim diagnosis atau prediksi keberhasilan akademik.

## Peta kode

| Lokasi | Tanggung jawab |
| --- | --- |
| index.html dan src/main.tsx | Metadata, font, CSS, dan pemasangan React |
| src/App.tsx | Sumber state aktif, navigasi, validasi data tersimpan, header dan footer |
| src/types/quiz.ts | Urutan kanonis styles, kontrak pertanyaan, opsi, formulir, event |
| src/data/questions.ts | Naskah dan urutan tiga pilihan pada setiap soal |
| src/data/results.ts | Deskripsi dan empat tips per tipe |
| src/components/LandingPage.tsx | Diagram, ilustrasi opsional, bagian informasi, FAQ dan CTA saat menggulir |
| src/components/QuizFlow.tsx | QuizFlow untuk satu soal serta LeadForm untuk validasi identitas |
| src/components/ResultPage.tsx | Presentasi hasil dan salin teks dengan alternatif manual |
| src/utils/scoring.ts | Fungsi murni score tanpa akses browser |
| src/utils/tracking.ts | Penyimpanan JSON, atribusi UTM dan event lokal |
| src/components/TrackingDebugger.tsx | Dialog native dengan salinan event terbaru saat dibuka |

## Alur dan invarian

```mermaid
flowchart LR
  A["/"] -->|Mulai atau lanjutkan| B["/kuis"]
  B -->|Delapan jawaban| C["Form di /kuis"]
  C -->|Kembali| B
  C -->|Valid| D["/hasil"]
  D -->|Ulangi| B
```

State berisi answers, step, dan name. Indeks step dimulai dari nol. Nilainya tidak boleh melebihi jumlah jawaban. Ketika pengguna kembali ke soal sebelumnya, jawaban sesudahnya tetap ada. Memilih opsi mengganti satu indeks lalu memajukan step. Saat step mencapai jumlah pertanyaan, formulir tampil. Perpindahan soal terjadi dalam satu entri riwayat. Gunakan tombol Kembali di dalam kuis untuk mengoreksi pilihan.

Nama terisi hanya setelah submit valid. Jika hasil sudah tersedia, membuka /kuis langsung menampilkan /hasil. Tanpa nama yang valid, /hasil kembali ke beranda. Mulai dari beranda melanjutkan kuis yang tertunda, sedangkan kuis yang sudah selesai direset. Aksi Ulangi Kuis juga mereset state. Navigasi memakai pushState dan popstate. Vercel menyajikan index.html untuk tautan langsung dan refresh.

## Skor

Urutan masukan pembuat soal adalah visual, auditori, kinestetik. Parameter order mengatur susunan tampilan secara deterministik agar tetap stabil saat halaman dimuat ulang. Setiap pilihan memberikan satu poin sesuai style. Persentase dihitung dari poin dibagi jumlah jawaban dikali 100. Satu jawaban bernilai 12,5%. Pecahan ditampilkan dengan koma untuk menjaga jumlah 100%.

Semua tipe dengan skor tertinggi masuk top. Fungsi memilih primary dari jawaban terakhir jika termasuk top, kemudian menelusuri dari soal pertama sampai menemukan anggota top. Misalnya untuk 3 visual, 3 auditori, 2 kinestetik dengan kedua soal kunci kinestetik, jawaban pertama yang masuk pasangan visual dan auditori menentukan tips. Badge tetap menampilkan kedua tipe. Skor dihitung ulang dari jawaban sehingga tidak ada dua versi hasil yang harus disinkronkan.

## Siklus data

| Kunci | Media | Isi dan umur |
| --- | --- | --- |
| bp.v1.quiz | localStorage | Jawaban, posisi dan nama. Diganti ketika mengulang. |
| bp.v1.utm | sessionStorage | Lima parameter aktif sampai sesi tab berakhir |
| bp.v1.events | sessionStorage | Maksimal 100 event terakhir beserta waktu ISO, payload dan UTM saat kejadian |

Jika salah satu utm_source, utm_medium, utm_campaign, utm_content, utm_term hadir saat pemuatan dokumen, seluruh set kampanye diganti. Parameter yang tidak disertakan dikosongkan. Tanpa parameter baru, sesi tab berlanjut. Nilai dibatasi 200 karakter per kunci.

PageView muncul sekali per pemuatan dokumen saat pertama masuk beranda. ViewContent mencatat awal kuis baru, termasuk ulang. Lead hanya saat submit valid. Ref pendingResult dikonsumsi sekali saat hasil baru tampil, sehingga refresh tidak mengulang CompleteRegistration. Jika fbq tersedia, event diteruskan ke sana. Reset Log hanya menghapus riwayat simulasi. Email hanya ada di state LeadForm dan hilang ketika komponen dilepas. Nama tidak masuk log atau teks salinan. URL kampanye tetap dapat terlihat oleh penyedia hosting saat permintaan halaman.

Jika browser memblokir penyimpanan, fungsi pembungkus menangani kegagalan dan aplikasi memakai memori. Kegagalan menyimpan progres memunculkan peringatan. Data rusak ditolak saat pemulihan. Dua tab berbagi progres lokal tanpa sinkronisasi langsung, sehingga penulisan terakhir berlaku.

## Ekstensi

Untuk menambah pertanyaan, perbarui data, salinan angka 8 di seluruh UI dan metadata, tes, serta kebijakan migrasi. Mengubah urutan atau makna soal memerlukan versi baru kunci quiz atau migrasi eksplisit. Jika menambah tipe, perbarui styles, pembuat pertanyaan, profil, penghitungan, warna, diagram dan pengujian. Pertahankan pemisahan fungsi murni dari efek browser.


## Visual hero aktif

Hero menggunakan diagram CSS dan ikon Lucide awal. Gambar AI tidak diimpor atau dikirim dalam build. Berkas PNG tetap tersedia sebagai arsip lokal. Panduan ilustrasi lama merupakan referensi opsional dan tidak aktif.
