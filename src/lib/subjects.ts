import type { Question } from "./quiz";
import { riyaziyyatQuestions } from "./questions/riyaziyyat";

export type SubjectId = "riyaziyyat" | "fizika" | "kimya" | "azerbaycan-dili" | "ingilis-dili";

export type Subject = {
  id: SubjectId;
  name: string;
  description: string;
};

export const subjects: Subject[] = [
  {
    id: "riyaziyyat",
    name: "Riyaziyyat",
    description: "Hesab, kəsrlər, faizlər, cəbr, tənliklər və həndəsə.",
  },
  { id: "fizika", name: "Fizika", description: "Mexanika, istilik, elektrik və optika." },
  { id: "kimya", name: "Kimya", description: "Maddələr, reaksiyalar və dövri sistem." },
  {
    id: "azerbaycan-dili",
    name: "Azərbaycan dili",
    description: "Fonetika, leksika, morfologiya və sintaksis.",
  },
  { id: "ingilis-dili", name: "İngilis dili", description: "Qrammatika, lüğət və oxu." },
];

/** A subject without a bank here is shown as coming soon. */
const banks: Partial<Record<SubjectId, Question[]>> = {
  riyaziyyat: riyaziyyatQuestions,
};

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function getBank(id: SubjectId): Question[] {
  return banks[id] ?? [];
}

export function hasQuestions(id: SubjectId): boolean {
  return getBank(id).length > 0;
}
