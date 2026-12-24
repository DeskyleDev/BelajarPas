import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { questions } from "../data/questions";
import type { LearningStyle, LeadData } from "../types/quiz";
export function QuizFlow({
  step,
  selected,
  back,
  answer,
}: {
  step: number;
  selected?: LearningStyle;
  back: () => void;
  answer: (a: LearningStyle) => void;
}) {
  const q = questions[step];
  const percent = Math.round((100 * (step + 1)) / questions.length);
  return (
    <section className="panel">
      <div className="row text-brand font-bold">
        Pertanyaan {step + 1} dari {questions.length}
        <span>{percent}%</span>
      </div>
      <div className="track mt-4 mb-8">
        <div style={{ width: percent + "%" }} />
      </div>
      <h1>{q.title}</h1>
      <p>Pilih satu jawaban yang paling sesuai denganmu.</p>
      <div className="grid gap-3 my-7">
        {q.options.map(({ style, text }, i) => (
          <button
            className="option"
            key={style}
            aria-pressed={selected === style}
            onClick={() => answer(style)}
          >
            <b>{"ABC"[i]}</b>
            {text}
            {selected === style && <Check className="ml-auto shrink-0" />}
          </button>
        ))}
      </div>
      <button className="plain" onClick={back}>
        <ArrowLeft size={19} />
        Kembali
      </button>
    </section>
  );
}
export function LeadForm({
  submit,
  back,
}: {
  submit: (name: string) => void;
  back: () => void;
}) {
  const [data, set] = useState<LeadData>({ name: "", email: "" });
  const [touched, touch] = useState({ name: false, email: false });
  const errors = {
    name: data.name.trim().length < 2 ? "Tulis nama minimal 2 karakter." : "",
    email:
      /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+[\p{L}]{2,}$/u.test(
        data.email.trim(),
      )
        ? ""
        : "Gunakan format email seperti nama@contoh.id.",
  };
  return (
    <form
      noValidate
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        touch({ name: true, email: true });
        if (errors.name || errors.email) {
          document.getElementById(errors.name ? "name" : "email")?.focus();
          return;
        }
        submit(data.name.trim());
      }}
    >
      <div className="badge mb-6">
        <Sparkles size={18} />8 dari 8 selesai
      </div>
      <h1>Hasilmu sudah siap!</h1>
      <p>
        Isi nama lengkap dan email untuk membuka hasil. Kamu boleh memakai data
        contoh.
      </p>
      {(["name", "email"] as const).map((key) => (
        <label className="block font-bold mt-6" key={key}>
          {key === "name" ? "Nama lengkap" : "Email"}
          <input
            type={key === "name" ? "text" : "email"}
            id={key}
            required
            autoComplete="off"
            maxLength={key === "name" ? 70 : 254}
            placeholder={key === "name" ? "Nama kamu" : "nama@contoh.id"}
            value={data[key]}
            aria-invalid={touched[key] && !!errors[key]}
            aria-describedby={key + "-error"}
            onBlur={() => touch({ ...touched, [key]: true })}
            onChange={(e) => set({ ...data, [key]: e.target.value })}
          />
          <span
            id={key + "-error"}
            aria-live="polite"
            className="text-red-700 font-medium"
          >
            {touched[key] && errors[key]}
          </span>
        </label>
      ))}
      <p className="flex gap-2 my-6">
        <LockKeyhole size={18} className="shrink-0 mt-1" />
        Mode simulasi: data hanya diproses di browser untuk menampilkan hasil
        personalmu. Email tidak disimpan.
      </p>
      <button className="btn w-full">
        Lihat Hasil Gaya Belajarku <ArrowRight size={18} />
      </button>
      <button type="button" className="plain mt-3" onClick={back}>
        <ArrowLeft size={18} />
        Kembali
      </button>
    </form>
  );
}
