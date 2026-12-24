import { useEffect, useRef, useState } from "react";


import {
  ArrowRight,
  Brain,
  Eye,
  Headphones,
  Hand,
  Clock3,
  CheckCircle2,
  Sparkles,
  Plus,
  BookOpen,
  TimerReset,
  Users,
  Compass,
  Lightbulb,
  CalendarCheck,
  GraduationCap,
} from "lucide-react";
const groups = [
  {
    id: "masalah",
    label: "Masalah belajar",
    title: "Pernah merasa seperti ini?",
    items: [
      [
        BookOpen,
        "Baca berulang, tetap lupa",
        "Semalam sudah hafal isi catatan. Begitu lihat soal ujian, rasanya semua hilang.",
      ],
      [
        TimerReset,
        "Baru mulai, sudah terdistraksi",
        "Niatnya belajar satu jam. Baru 15 menit, tangan sudah sibuk membuka ponsel.",
      ],
      [
        Users,
        "Cara teman belum tentu pas",
        "Sudah ikut cara belajar teman yang juara kelas, tapi kamu malah makin bingung.",
      ],
    ],
  },
  {
    id: "manfaat",
    label: "Manfaat kuis",
    title: "Kenali caramu memahami materi",
    items: [
      [
        Compass,
        "Pahami kebiasaanmu",
        "Lihat perbandingan pilihan visual, auditori, dan kinestetik dari jawabanmu.",
      ],
      [
        Lightbulb,
        "Coba strategi baru",
        "Pilih satu dari empat tips praktis untuk dicoba di sesi belajar berikutnya.",
      ],
      [
        CalendarCheck,
        "Rencanakan waktu belajar",
        "Gunakan tipsmu untuk menyusun sesi latihan yang terarah menjelang UTBK, UTS, atau UAS.",
      ],
    ],
  },
  {
    id: "cara",
    label: "Cara kerja",
    title: "Tiga langkah sederhana",
    items: [
      [
        "01",
        "Jawab 8 pertanyaan",
        "Pilih kebiasaan yang paling mirip dengan caramu belajar sehari-hari.",
      ],
      [
        "02",
        "Isi nama dan email",
        "Gunakan nama panggilan dan email contoh untuk membuka laporan personal.",
      ],
      [
        "03",
        "Lihat hasil dan tips",
        "Baca profilmu, salin ringkasannya, lalu coba satu tips hari ini.",
      ],
    ],
  },
] as const;
const faq = [
  [
    "Apakah kuis ini gratis?",
    "Ya. Kamu bisa mengulang kuis kapan saja tanpa login atau membayar.",
  ],
  [
    "Apa arti hasil kuis ini?",
    "Hasil menunjukkan preferensi dari delapan jawabanmu. Kamu tetap bisa memadukan berbagai teknik dan mengevaluasi sendiri mana yang membantu.",
  ],
  [
    "Bagaimana kalau dua skor sama tinggi?",
    "Keduanya ditampilkan sebagai tipe kombinasi. Jawaban soal terakhir, lalu soal pertama, diprioritaskan untuk memilih tips. Jika keduanya di luar kombinasi, kami memakai pilihan paling awal yang termasuk kombinasi.",
  ],
  [
    "Apakah data saya disimpan?",
    "Nama dan jawaban tersimpan di browser ini sampai kamu memulai kuis baru atau menghapus data situs. Email hanya diperiksa formatnya. Gunakan data contoh jika memakai perangkat bersama.",
  ],
];
function Diagram() { return (<div className="diagram" aria-label="Tiga gaya belajar" role="group">
      <div className="orbit">
        <div className="core">
          <Brain strokeWidth={1.5} />
        </div>
      </div>
      <div className="tag visual">
        <i>
          <Eye />
        </i>
        <div>
          Visual<small>Melihat</small>
        </div>
      </div>
      <div className="tag audio">
        <i>
          <Headphones />
        </i>
        <div>
          Auditori<small>Mendengar</small>
        </div>
      </div>
      <div className="tag motion">
        <i>
          <Hand />
        </i>
        <div>
          Kinestetik<small>Mempraktikkan</small>
        </div>
      </div>
      <span className="shine s1" />
      <span className="shine s2" />
      <span className="shine s3" />
      <span className="dot d1" />
      <span className="dot d2" />
      <span className="dot d3" />
    </div>
  );
}
export function LandingPage({
  start,
  resume,
}: {
  start: () => void;
  resume: boolean;
}) {
  const hero = useRef<HTMLElement>(null);
  const end = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const check = () =>
      setSticky(
        hero.current!.getBoundingClientRect().bottom <= 78 &&
          end.current!.getBoundingClientRect().top > innerHeight,
      );
    check();
    window.addEventListener("scroll", check);
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  const cta = (
    <button className="btn" onClick={start}>
      {resume ? "Lanjutkan Kuis" : "Mulai Kuis Sekarang"}
      <ArrowRight size={21} />
    </button>
  );
  return (
    <>
      <section ref={hero} className="hero">
        <div className="wrap">
          <div className="intro">
            <div className="badge">
              <GraduationCap size={19} />
              Untuk Siswa SMA & Mahasiswa
            </div>
            <h1>
              Sudah belajar lama,
              <br />
              tapi materi masih <em>susah nempel?</em>
            </h1>
            <p>
              Temukan gaya belajar yang pas buat kamu lewat 8 pertanyaan
              singkat. Gratis, lengkap dengan tips yang bisa langsung kamu coba.
            </p>
            {cta}
            <div className="meta">
              <Clock3 />2 menit
              <span />
              <CheckCircle2 />
              Tanpa login
            </div>
          </div>
          <Diagram />
        </div>
      </section>
      {groups.map(({ id, label, title, items }) => (
        <section id={id} key={id} className="block-section">
          <div className="wrap">
            <div className="kicker">{label}</div>
            <h2>{title}</h2>
            <div className="cards">
              {items.map(([Icon, title, copy], i) => (
                <article key={title}>
                  <i className={["visual", "audio", "motion"][i]}>
                    {typeof Icon === "string" ? Icon : <Icon />}
                  </i>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section id="faq" className="block-section">
        <div className="wrap max-w-3xl">
          <div className="kicker">FAQ</div>
          <h2>Pertanyaan umum</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary className="row">
                {q}
                <Plus className="shrink-0 text-brand" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="end" ref={end}>
        <Sparkles className="mx-auto mb-5" />
        <h2>Siap menemukan cara belajarmu?</h2>
        {cta}
      </section>
      {sticky && <div className="bottom sm:hidden">{cta}</div>}
    </>
  );
}

