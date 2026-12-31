import type { Question } from "../quiz";

export const ingilisDiliQuestions: Question[] = [
  {
    id: "ingilis-1",
    topic: "Grammar",
    text: "Choose the correct form: She ___ to school every day.",
    options: ["go", "goes", "going", "gone"],
    correct: 1,
    explanation: "He, she, it ilə Present Simple zamanında felə -s və ya -es artırılır.",
  },
  {
    id: "ingilis-2",
    topic: "Tenses",
    text: "I ___ my homework yesterday.",
    options: ["do", "does", "did", "doing"],
    correct: 2,
    explanation: "Yesterday keçmiş zamanı bildirir. Ona görə Past Simple işlənir: did.",
  },
  {
    id: "ingilis-3",
    topic: "Articles",
    text: "He is ___ honest man.",
    options: ["a", "an", "the", "—"],
    correct: 1,
    explanation: "Honest sözündə h hərfi oxunmur. Söz sait səslə başladığı üçün an işlənir.",
  },
  {
    id: "ingilis-4",
    topic: "Vocabulary",
    text: "Choose the synonym of 'difficult'.",
    options: ["Easy", "Simple", "Hard", "Short"],
    correct: 2,
    explanation: "Difficult və hard sözləri 'çətin' mənasını verir.",
  },
  {
    id: "ingilis-5",
    topic: "Prepositions",
    text: "She is interested ___ music.",
    options: ["on", "at", "in", "for"],
    correct: 2,
    explanation: "Interested sözündən sonra in sözönü işlənir.",
  },
];