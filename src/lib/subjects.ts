import type { Question } from "./quiz";
import { riyaziyyatQuestions } from "./questions/riyaziyyat";
import { tarixQuestions } from "./questions/tarix";
import { informatikaQuestions } from "./questions/informatika";
import { fizikaQuestions } from "./questions/fizika";
import { kimyaQuestions } from "./questions/kimya";
import { ingilisDiliQuestions } from "./questions/ingilis-dili";
import { azerbaycanDiliQuestions } from "./questions/azerbaycan-dili";
import { edebiyyatQuestions } from "./questions/edebiyyat";
import { cografiyaQuestions } from "./questions/cografiya";
import { biologiyaQuestions } from "./questions/biologiya";
export type SubjectId =
  | "riyaziyyat"
  | "fizika"
  | "kimya"
  | "azerbaycan-dili"
  | "ingilis-dili"
  | "tarix"
  | "edebiyyat"
  | "cografiya"
  | "informatika"
  | "biologiya";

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
  { id: "tarix", name: "Tarix", description: "Azərbaycan və dünya tarixi." },
  { id: "edebiyyat", name: "Ədəbiyyat", description: "Azərbaycan və dünya ədəbiyyatı." },
  { id: "cografiya", name: "Coğrafiya", description: "Fiziki və iqtisadi coğrafiya." },
    {
    id: "informatika",
    name: "İnformatika",
    description: "İnformasiya texnologiyaları və proqramlaşdırma.",
  },
  {
    id: "biologiya",
    name: "Biologiya",
    description: "Hüceyrə, canlılar aləmi, genetika və insan anatomiyası.",
  },
];
/** A subject without a bank here is shown a];s coming soon. */
const banks: Partial<Record<SubjectId, Question[]>> = {
  riyaziyyat: riyaziyyatQuestions,
  tarix: tarixQuestions,
  informatika: informatikaQuestions,
  fizika: fizikaQuestions,
kimya: kimyaQuestions,
"ingilis-dili": ingilisDiliQuestions,
"azerbaycan-dili": azerbaycanDiliQuestions,
edebiyyat: edebiyyatQuestions,
cografiya: cografiyaQuestions,
  biologiya: biologiyaQuestions,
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
