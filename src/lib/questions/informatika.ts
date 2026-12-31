import type { Question } from "../quiz";

export const informatikaQuestions: Question[] = [
  {
    id: "informatika-1",
    topic: "Kompüterin quruluşu",
    text: "Kompüterin əsas hesablama qurğusu hansıdır?",
    options: ["RAM", "CPU", "HDD", "Monitor"],
    correct: 1,
    explanation: "CPU (prosessor) kompüterdə əmrləri icra edir və hesablamaları yerinə yetirir.",
  },
  {
    id: "informatika-2",
    topic: "Yaddaş",
    text: "RAM yaddaşının əsas xüsusiyyəti hansıdır?",
    options: [
      "Məlumatı daimi saxlayır",
      "Yalnız şəkilləri saxlayır",
      "Müvəqqəti yaddaşdır",
      "İnternetə qoşulmanı təmin edir",
    ],
    correct: 2,
    explanation: "RAM kompüter işləyərkən məlumatları müvəqqəti saxlayır.",
  },
  {
    id: "informatika-3",
    topic: "Say sistemləri",
    text: "Onluq say sistemində 10 ədədinin ikilik qarşılığı hansıdır?",
    options: ["1000", "1010", "1100", "1110"],
    correct: 1,
    explanation: "10 = 8 + 2 olduğuna görə ikilik yazılışı 1010-dur.",
  },
  {
    id: "informatika-4",
    topic: "Alqoritmlər",
    text: "Alqoritm nədir?",
    options: [
      "Kompüter qurğusu",
      "Məsələnin həlli üçün ardıcıl əmrlər toplusu",
      "Yaddaş növü",
      "Proqramlaşdırma dili",
    ],
    correct: 1,
    explanation: "Alqoritm müəyyən məsələnin həlli üçün addımların ardıcıllığıdır.",
  },
  {
    id: "informatika-5",
    topic: "Proqramlaşdırma",
    text: "Python dilində ekrana məlumat çıxarmaq üçün hansı funksiyadan istifadə olunur?",
    options: ["input()", "print()", "int()", "range()"],
    correct: 1,
    explanation: "Python dilində print() funksiyası məlumatı ekrana çıxarır.",
  },
];