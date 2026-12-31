import type { Question } from "../quiz";

export const kimyaQuestions: Question[] = [
  {
    id: "kimya-1",
    topic: "Atomun quruluşu",
    text: "Atomun nüvəsində hansı hissəciklər yerləşir?",
    options: [
      "Proton və neytron",
      "Proton və elektron",
      "Elektron və neytron",
      "Yalnız elektron",
    ],
    correct: 0,
    explanation: "Atomun nüvəsi müsbət yüklü protonlardan və yüksüz neytronlardan ibarətdir.",
  },
  {
    id: "kimya-2",
    topic: "Dövri sistem",
    text: "Oksigenin kimyəvi işarəsi hansıdır?",
    options: ["Ox", "O", "Og", "Os"],
    correct: 1,
    explanation: "Oksigen elementinin kimyəvi işarəsi O-dur.",
  },
  {
    id: "kimya-3",
    topic: "Kimyəvi reaksiyalar",
    text: "Suyun kimyəvi formulu hansıdır?",
    options: ["CO₂", "H₂O", "O₂", "H₂"],
    correct: 1,
    explanation: "Su iki hidrogen və bir oksigen atomundan təşkil olunur.",
  },
  {
    id: "kimya-4",
    topic: "Kimyəvi rabitə",
    text: "NaCl birləşməsində hansı rabitə mövcuddur?",
    options: [
      "Kovalent polyar",
      "Kovalent qeyri-polyar",
      "İon",
      "Metallik",
    ],
    correct: 2,
    explanation: "NaCl natrium və xlor ionları arasında yaranan ion rabitəsinə malikdir.",
  },
  {
    id: "kimya-5",
    topic: "Məhlullar",
    text: "Məhlulda həll olan maddə necə adlanır?",
    options: ["Həlledici", "Həll olan maddə", "Çöküntü", "Katalizator"],
    correct: 1,
    explanation: "Məhlulda həll olan komponent həll olan maddə adlanır.",
  },
];