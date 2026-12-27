import { describe, expect, it } from "vitest";
import {
  EXAM_SIZES,
  formatClock,
  gradeFor,
  minutesFor,
  pickQuestions,
  scoreTest,
  toExamSize,
  topicBreakdown,
} from "@/lib/quiz";
import { getBank, subjects } from "@/lib/subjects";

const qs = [
  { id: "a", topic: "X", text: "", options: ["1", "2", "3", "4"], correct: 0, explanation: "" },
  { id: "b", topic: "X", text: "", options: ["1", "2", "3", "4"], correct: 1, explanation: "" },
  { id: "c", topic: "Y", text: "", options: ["1", "2", "3", "4"], correct: 1, explanation: "" },
  { id: "d", topic: "Y", text: "", options: ["1", "2", "3", "4"], correct: 0, explanation: "" },
];

describe("scoreTest", () => {
  it("counts correct, wrong and skipped answers and the percentage", () => {
    expect(scoreTest(qs, { a: 0, b: 0, c: 1 })).toEqual({
      total: 4,
      correct: 2,
      wrong: 1,
      skipped: 1,
      percent: 50,
      grade: "Kafi",
    });
  });

  it("gives nothing for an empty sheet", () => {
    expect(scoreTest(qs, {}).percent).toBe(0);
  });
});

describe("topicBreakdown", () => {
  it("groups right answers by topic", () => {
    expect(topicBreakdown(qs, { a: 0, b: 0, c: 1 })).toEqual([
      { topic: "X", total: 2, correct: 1 },
      { topic: "Y", total: 2, correct: 1 },
    ]);
  });
});

describe("gradeFor", () => {
  it("uses the 90 / 70 / 50 thresholds", () => {
    expect(gradeFor(90)).toBe("Əla");
    expect(gradeFor(89)).toBe("Yaxşı");
    expect(gradeFor(70)).toBe("Yaxşı");
    expect(gradeFor(69)).toBe("Kafi");
    expect(gradeFor(50)).toBe("Kafi");
    expect(gradeFor(49)).toBe("Zəif");
  });
});

describe("exam sizes", () => {
  it("offers 20, 30 and 50 questions", () => {
    expect([...EXAM_SIZES]).toEqual([20, 30, 50]);
  });

  it("falls back to 20 for anything else", () => {
    expect(toExamSize("30")).toBe(30);
    expect(toExamSize(50)).toBe(50);
    expect(toExamSize(25)).toBe(20);
    expect(toExamSize(undefined)).toBe(20);
  });

  it("allows a minute and a half per question", () => {
    expect(minutesFor(20)).toBe(30);
    expect(minutesFor(30)).toBe(45);
    expect(minutesFor(50)).toBe(75);
  });
});

describe("pickQuestions", () => {
  it("draws the asked number of different questions", () => {
    const bank = getBank("riyaziyyat");
    for (const size of EXAM_SIZES) {
      const picked = pickQuestions(bank, size);
      expect(picked.length).toBe(size);
      expect(new Set(picked.map((q) => q.id)).size).toBe(size);
    }
  });
});

describe("formatClock", () => {
  it("shows minutes and seconds", () => {
    expect(formatClock(75 * 60_000)).toBe("75:00");
    expect(formatClock(61_000)).toBe("01:01");
    expect(formatClock(-5)).toBe("00:00");
  });
});

describe("question banks", () => {
  it("give every question four different options and a valid key", () => {
    for (const s of subjects) {
      const bank = getBank(s.id);
      expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);
      for (const q of bank) {
        expect(q.options.length).toBe(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
    }
  });

  it("hold enough mathematics questions for the 50-question exam", () => {
    expect(getBank("riyaziyyat").length).toBeGreaterThanOrEqual(50);
  });
});
