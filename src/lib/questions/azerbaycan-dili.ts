import type { Question } from "../quiz";

export const azerbaycanDiliQuestions: Question[] = [
  {
    id: "azdili-1",
    topic: "Fonetika",
    text: "Azərbaycan dilində neçə sait səs var?",
    options: ["8", "9", "10", "11"],
    correct: 1,
    explanation: "Azərbaycan dilində 9 sait səs var.",
  },
  {
    id: "azdili-2",
    topic: "Leksika",
    text: "'Cəsur' sözünün sinonimini seçin.",
    options: ["Qorxaq", "İgid", "Zəif", "Tənbəl"],
    correct: 1,
    explanation: "Cəsur və igid sözləri yaxın mənalı sözlərdir.",
  },
  {
    id: "azdili-3",
    topic: "Morfologiya",
    text: "Hansı söz isimdir?",
    options: ["Gözəl", "Qaçmaq", "Kitab", "Sürətlə"],
    correct: 2,
    explanation: "Kitab əşya adı bildirir və isimdir.",
  },
  {
    id: "azdili-4",
    topic: "Sintaksis",
    text: "Cümlənin baş üzvləri hansılardır?",
    options: [
      "Təyin və tamamlıq",
      "Mübtəda və xəbər",
      "Zərflik və təyin",
      "Tamamlıq və xəbər",
    ],
    correct: 1,
    explanation: "Cümlənin baş üzvləri mübtəda və xəbərdir.",
  },
  {
    id: "azdili-5",
    topic: "Orfoqrafiya",
    text: "Hansı söz düzgün yazılmışdır?",
    options: ["Məsuliyyət", "Məsuliyət", "Məsuluyyət", "Məsuluyət"],
    correct: 0,
    explanation: "Sözün düzgün yazılışı məsuliyyətdir.",
  },
];