import { useState } from "react";
import { Copy, RotateCcw, Sparkles } from "lucide-react";
import type { LearningStyle } from "../types/quiz";
import { profiles } from "../data/results";
import { score } from "../utils/scoring";
export function ResultPage({
  answers,
  name,
  restart,
}: {
  answers: LearningStyle[];
  name: string;
  restart: () => void;
}) {
  const { primary, bars, top } = score(answers);
  const profile = profiles[primary];
  const combo = top.length > 1 ? "Tipe kombinasi " + top.join(" + ") : "";
  const fmt = (n: number) => n.toLocaleString("id-ID") + "%";
  const summary = [
    "BelajarPas — " + primary,
    combo,
    bars.map((b) => b.style + " " + fmt(b.value)).join(" • "),
    ...profile.tips,
  ]
    .filter(Boolean)
    .join("\n");
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      set("Tersalin!");
      setTimeout(() => set(""), 2500);
    } catch {
      set("Salin teks berikut secara manual.");
    }
  }
  return (
    <section className="panel result">
      <div className="badge mb-5">
        <Sparkles size={18} />
        Hasil kuis
      </div>
      <h1>
        Hai, {name}! Kamu cenderung{" "}
        <span className="text-brand">{primary}</span>.
      </h1>
      {combo && <strong className="block text-teal-700 mb-3">{combo}</strong>}
      <p>{profile.description}</p>
      <div className="my-7 grid gap-4">
        {bars.map(({ style, value }, i) => (
          <div key={style}>
            <div className="row font-bold mb-2">
              {style}
              <span>{fmt(value)}</span>
            </div>
            <div className="track">
              <div
                style={{
                  width: value + "%",
                  background: ["#5146e5", "#0d9488", "#f59e0b"][i],
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <h3>4 tips yang bisa kamu coba</h3>
      <ol className="my-4 grid gap-3">
        {profile.tips.map((t, i) => (
          <li key={t} className="flex gap-3">
            <b className="text-brand">0{i + 1}</b>
            {t}
          </li>
        ))}
      </ol>
      <p>
        Hasil ini mencerminkan pilihanmu saat ini. Coba juga teknik lain untuk
        melihat apa yang membantumu.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn" onClick={copy}>
          <Copy size={19} />
          Salin Ringkasan Hasil
        </button>
        <button className="plain" onClick={restart}>
          <RotateCcw size={18} />
          Ulangi Kuis
        </button>
      </div>
      <div role="status" className="text-teal-700 font-bold">
        {status}
      </div>
      {status.startsWith("Salin") && (
        <textarea
          aria-label="Ringkasan"
          readOnly
          className="w-full h-40"
          onFocus={(e) => e.target.select()}
          value={summary}
        />
      )}
    </section>
  );
}
