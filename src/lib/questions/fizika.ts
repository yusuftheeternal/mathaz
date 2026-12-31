import type { Question } from "../quiz";

export const fizikaQuestions: Question[] = [
  {
    id: "fizika-1",
    topic: "Kinematika",
    text: "Cisim 5 saniyədə 40 metr yol gedir. Orta sürəti nə qədərdir?",
    options: ["5 m/s", "8 m/s", "10 m/s", "20 m/s"],
    correct: 1,
    explanation: "v = s/t = 40/5 = 8 m/s.",
  },
  {
    id: "fizika-2",
    topic: "Kinematika",
    text: "Sürəti 4 m/s olan cismin 6 saniyədə getdiyi yolu tapın.",
    options: ["10 m", "18 m", "24 m", "30 m"],
    correct: 2,
    explanation: "s = vt = 4 × 6 = 24 metr.",
  },
  {
    id: "fizika-3",
    topic: "Dinamika",
    text: "Kütləsi 5 kq olan cismə 20 N qüvvə təsir edir. Təcilini tapın.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    correct: 1,
    explanation: "Nyutonun ikinci qanununa görə a = F/m = 20/5 = 4 m/s².",
  },
  {
    id: "fizika-4",
    topic: "Statika",
    text: "Qüvvə momenti hansı düsturla hesablanır?",
    options: ["M = F·l", "M = m·g", "M = F/s", "M = v·t"],
    correct: 0,
    explanation: "Qüvvə momenti qüvvənin çiyinə hasilinə bərabərdir.",
  },
  {
    id: "fizika-5",
    topic: "İş və enerji",
    text: "10 N qüvvə cismi qüvvə istiqamətində 5 m hərəkət etdirir. Görülən işi tapın.",
    options: ["2 J", "15 J", "50 J", "100 J"],
    correct: 2,
    explanation: "A = F·s = 10 × 5 = 50 J.",
  },
];