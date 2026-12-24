import { styles, type LearningStyle } from "../types/quiz.ts";
import { questions } from "../data/questions.ts";
export function score(answers: LearningStyle[]) {
  if (
    answers.length !== questions.length ||
    answers.some((a) => !styles.includes(a))
  )
    throw Error("Jawaban belum lengkap");
  const counts = { Visual: 0, Auditori: 0, Kinestetik: 0 };
  for (const answer of answers) counts[answer]++;
  const top = styles.filter(
    (s) => counts[s] === Math.max(...Object.values(counts)),
  );
  const primary = [answers.at(-1)!, ...answers].find((s) => top.includes(s))!;
  const bars = styles.map((style) => ({
    style,
    value: (counts[style] * 100) / answers.length,
  }));
  return { primary, top, bars };
}
