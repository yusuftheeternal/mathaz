export type Question = {
  id: string;
  topic: string;
  text: string;
  /** Always four options. */
  options: string[];
  /** Index of the right option. */
  correct: number;
  explanation: string;
};

export const EXAM_SIZES = [20, 30, 50] as const;
export type ExamSize = (typeof EXAM_SIZES)[number];

export function toExamSize(value: unknown): ExamSize {
  return EXAM_SIZES.find((s) => s === Number(value)) ?? 20;
}

/** One and a half minutes per question: 20 → 30 min, 30 → 45 min, 50 → 75 min. */
export function minutesFor(size: number): number {
  return Math.round(size * 1.5);
}

export type Grade = "Əla" | "Yaxşı" | "Kafi" | "Zəif";

export type QuizScore = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  percent: number;
  grade: Grade;
};

/** Answers map a question id to the index of the chosen option. */
export type Answers = Record<string, number>;

export function gradeFor(percent: number): Grade {
  if (percent >= 90) return "Əla";
  if (percent >= 70) return "Yaxşı";
  if (percent >= 50) return "Kafi";
  return "Zəif";
}

/** An unanswered question earns nothing, the same as a wrong one. */
export function scoreTest(questions: readonly Question[], answers: Answers): QuizScore {
  let correct = 0;
  let skipped = 0;
  for (const q of questions) {
    const chosen = answers[q.id];
    if (chosen === undefined) skipped += 1;
    else if (chosen === q.correct) correct += 1;
  }
  const total = questions.length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return {
    total,
    correct,
    skipped,
    wrong: total - correct - skipped,
    percent,
    grade: gradeFor(percent),
  };
}

export type TopicResult = { topic: string; total: number; correct: number };

export function topicBreakdown(questions: readonly Question[], answers: Answers): TopicResult[] {
  const byTopic = new Map<string, TopicResult>();
  for (const q of questions) {
    const row = byTopic.get(q.topic) ?? { topic: q.topic, total: 0, correct: 0 };
    row.total += 1;
    if (answers[q.id] === q.correct) row.correct += 1;
    byTopic.set(q.topic, row);
  }
  return [...byTopic.values()];
}

/** Draws `count` different questions in random order; never more than the bank holds. */
export function pickQuestions(
  bank: readonly Question[],
  count: number,
  random: () => number = Math.random,
): Question[] {
  const pool = [...bank];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const a = pool[i];
    const b = pool[j];
    if (a !== undefined && b !== undefined) {
      pool[i] = b;
      pool[j] = a;
    }
  }
  return pool.slice(0, Math.max(0, count));
}

export function formatClock(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
