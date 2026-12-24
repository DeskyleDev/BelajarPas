import { styles, type Question } from "../types/quiz.ts";
function question(
  title: string,
  v: string,
  a: string,
  k: string,
  order: number[],
): Question {
  return {
    title,
    options: order.map((i) => ({ style: styles[i], text: [v, a, k][i] })),
  };
}
export const questions = [
  question(
    "Saat guru atau dosen menjelaskan materi, bagaimana kamu mencatatnya?",
    "Membuat bagan dan memberi warna pada kata kunci.",
    "Menulis inti penjelasan sambil mengulangnya pelan-pelan.",
    "Langsung mencoba contoh soal di buku catatan.",
    [0, 1, 2],
  ),
  question(
    "Besok ada ujian. Apa yang kamu lakukan malam ini?",
    "Melihat kembali rangkuman bergambar.",
    "Saling bertanya jawab dengan teman.",
    "Mengerjakan simulasi ujian dengan batas waktu.",
    [2, 0, 1],
  ),
  question(
    "Saat bertemu konsep baru, apa yang paling membantumu?",
    "Melihat ilustrasi yang menunjukkan alurnya.",
    "Mendengarkan penjelasan dengan contoh sehari-hari.",
    "Mencoba sendiri lewat percobaan sederhana.",
    [1, 2, 0],
  ),
  question(
    "Bagaimana caramu mengingat istilah yang sulit?",
    "Membayangkan posisi istilah itu di halaman buku.",
    "Mengucapkannya dengan irama yang mudah diingat.",
    "Memindahkan kartu istilah ke kelompok yang sesuai.",
    [0, 2, 1],
  ),
  question(
    "Kalau bebas memilih tempat belajar, mana yang kamu suka?",
    "Meja rapi dengan papan untuk menempel catatan.",
    "Ruangan tenang untuk membaca dengan suara lantang.",
    "Ruang luas supaya bisa berpindah posisi dan bergerak.",
    [1, 0, 2],
  ),
  question(
    "Dalam proyek kelompok, bagian mana yang ingin kamu kerjakan?",
    "Merancang tampilan slide dan infografik.",
    "Memimpin diskusi dan mempresentasikan hasil.",
    "Merakit model atau menyiapkan demonstrasi.",
    [2, 1, 0],
  ),
  question(
    "Saat buntu mengerjakan soal, apa langkah pertamamu?",
    "Menggambar hubungan antara informasi yang diketahui.",
    "Menjelaskan soal itu kepada teman untuk berdiskusi.",
    "Mencoba beberapa cara dengan angka yang lebih sederhana.",
    [0, 1, 2],
  ),
  question(
    "Setelah kelas selesai, bagaimana kamu mengulang materi?",
    "Menyusun peta konsep dari ingatan.",
    "Merekam penjelasan dengan bahasaku sendiri.",
    "Mempraktikkan kembali langkah yang dicontohkan.",
    [2, 0, 1],
  ),
];
