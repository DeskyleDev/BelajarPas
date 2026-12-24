import test from "node:test";
import assert from "node:assert/strict";
import { score } from "../src/utils/scoring.ts";
import { questions } from "../src/data/questions.ts";
import { styles } from "../src/types/quiz.ts";
test("Isi kuis dan validasi", () => {
  assert.equal(questions.length, 8);
  for (const q of questions)
    assert.deepEqual(q.options.map((o) => o.style).sort(), [...styles].sort());
  assert.throws(() => score([]));
  assert.throws(() => score(Array(8).fill("x")));
});
test("Seluruh 6561 kombinasi termasuk seri", () => {
  for (let n = 0; n < 3 ** 8; n++) {
    const a = Array.from(
      { length: 8 },
      (_, i) => styles[Math.floor(n / 3 ** i) % 3],
    );
    const result = score(a);
    const counts = styles.map((s) => a.filter((x) => x === s).length);
    const top = styles.filter((_, i) => counts[i] === Math.max(...counts));
    assert.deepEqual(result.top, top);
    assert.equal(
      result.primary,
      top.includes(a[7]) ? a[7] : a.find((s) => top.includes(s)),
    );
    assert.equal(
      result.bars.reduce((sum, b) => sum + b.value, 0),
      100,
    );
    result.bars.forEach((b, i) => assert.equal(b.value, counts[i] * 12.5));
  }
});
