# BelajarPas — Kuis Gaya Belajar

Demo berbahasa Indonesia untuk siswa SMA dan mahasiswa. Delapan pilihan kebiasaan belajar menghasilkan tiga persentase dan empat tips. Hasilnya bisa disalin tanpa menyertakan identitas pengguna.

![Beranda desktop](docs/screenshots/1440-beranda.png)

## Menjalankan aplikasi

Gunakan Node.js 24 dan npm. Dari direktori yang berisi package.json, jalankan perintah berikut.

```sh
npm ci
npm run dev
```

Buka alamat yang dicetak Vite. Untuk demo kampanye, buka [contoh URL lokal](http://localhost:5173/?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_kuis&utm_content=hero) dan sesuaikan port jika perlu.

Pilih **Mulai Kuis**, jawab delapan pertanyaan, lalu gunakan nama dan email contoh. Buka **Simulasi Tracking Log** di bagian bawah halaman hasil. Urutan normal adalah PageView → ViewContent → Lead → CompleteRegistration. Setiap event juga tercatat di konsol browser. Tidak perlu akun, API key, database, atau SDK pelacakan.

Nama dan jawaban bertahan di browser. Email hanya divalidasi di formulir. Hindari memasukkan data pribadi ke parameter URL. Untuk membersihkan seluruh data demo, hapus data situs melalui pengaturan browser.

## Panduan

- [Arsitektur dan alur data](ARCHITECTURE.md)
- [Petunjuk pengembangan untuk AI](AGENTS.md)
- [Desain dan aksesibilitas](DESIGN_SYSTEM.md)
- [Prompt ilustrasi dan cara memasang](docs/PROMPT-ILUSTRASI.md)
- [Pengujian](TESTING.md) dan [deployment](DEPLOYMENT.md)
- [Screenshot desktop dan ponsel](docs/screenshots)

