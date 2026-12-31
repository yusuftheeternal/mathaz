
export interface Topic {
  id: string;
  subjectId: string;
  name: string;
}

export const topics: Topic[] = [
  // RİYAZİYYAT
  { id: "numbers", subjectId: "riyaziyyat", name: "Ədədlər" },
  { id: "fractions", subjectId: "riyaziyyat", name: "Kəsrlər" },
  { id: "percent", subjectId: "riyaziyyat", name: "Faiz" },
  { id: "equations", subjectId: "riyaziyyat", name: "Tənliklər" },
  { id: "inequalities", subjectId: "riyaziyyat", name: "Bərabərsizliklər" },
  { id: "functions", subjectId: "riyaziyyat", name: "Funksiyalar" },
  { id: "trigonometry", subjectId: "riyaziyyat", name: "Triqonometriya" },
  { id: "probability", subjectId: "riyaziyyat", name: "Ehtimal" },

  // FİZİKA
  { id: "kinematics", subjectId: "fizika", name: "Kinematika" },
  { id: "dynamics", subjectId: "fizika", name: "Dinamika" },
  { id: "statics", subjectId: "fizika", name: "Statika" },
  { id: "energy", subjectId: "fizika", name: "İş və enerji" },
  { id: "electricity", subjectId: "fizika", name: "Elektrik" },
  { id: "optics", subjectId: "fizika", name: "Optika" },
  { id: "thermodynamics", subjectId: "fizika", name: "Termodinamika" },

  // KİMYA
  { id: "atoms", subjectId: "kimya", name: "Atomun quruluşu" },
  { id: "periodic", subjectId: "kimya", name: "Dövri sistem" },
  { id: "bonds", subjectId: "kimya", name: "Kimyəvi rabitə" },
  { id: "reactions", subjectId: "kimya", name: "Kimyəvi reaksiyalar" },
  { id: "solutions", subjectId: "kimya", name: "Məhlullar" },
  { id: "organic", subjectId: "kimya", name: "Üzvi kimya" },

  // İNGİLİS DİLİ
  { id: "tenses", subjectId: "ingilis-dili", name: "Tenses" },
  { id: "articles", subjectId: "ingilis-dili", name: "Articles" },
  { id: "prepositions", subjectId: "ingilis-dili", name: "Prepositions" },
  { id: "passive", subjectId: "ingilis-dili", name: "Passive Voice" },
  { id: "conditionals", subjectId: "ingilis-dili", name: "Conditionals" },
  { id: "vocabulary", subjectId: "ingilis-dili", name: "Vocabulary" },

  // AZƏRBAYCAN DİLİ
  { id: "phonetics", subjectId: "azerbaycan-dili", name: "Fonetika" },
  { id: "lexicology", subjectId: "azerbaycan-dili", name: "Leksikologiya" },
  { id: "morphology", subjectId: "azerbaycan-dili", name: "Morfologiya" },
  { id: "syntax", subjectId: "azerbaycan-dili", name: "Sintaksis" },
  { id: "punctuation", subjectId: "azerbaycan-dili", name: "Durğu işarələri" },
  { id: "orthography", subjectId: "azerbaycan-dili", name: "Orfoqrafiya" },

  // TARİX
  { id: "ancient-history", subjectId: "tarix", name: "Qədim tarix" },
  { id: "medieval-history", subjectId: "tarix", name: "Orta əsrlər" },
  { id: "azerbaijan-history", subjectId: "tarix", name: "Azərbaycan tarixi" },
  { id: "modern-history", subjectId: "tarix", name: "Yeni tarix" },
  { id: "contemporary-history", subjectId: "tarix", name: "Müasir tarix" },

  // ƏDƏBİYYAT
  { id: "oral-literature", subjectId: "edebiyyat", name: "Şifahi xalq ədəbiyyatı" },
  { id: "classical-literature", subjectId: "edebiyyat", name: "Klassik ədəbiyyat" },
  { id: "romanticism", subjectId: "edebiyyat", name: "Romantizm" },
  { id: "realism", subjectId: "edebiyyat", name: "Realizm" },
  { id: "modern-literature", subjectId: "edebiyyat", name: "Müasir ədəbiyyat" },

  // COĞRAFİYA
  { id: "earth", subjectId: "cografiya", name: "Yer kürəsi" },
  { id: "atmosphere", subjectId: "cografiya", name: "Atmosfer" },
  { id: "hydrosphere", subjectId: "cografiya", name: "Hidrosfer" },
  { id: "lithosphere", subjectId: "cografiya", name: "Litosfer" },
  { id: "population", subjectId: "cografiya", name: "Əhali coğrafiyası" },
  { id: "economic-geography", subjectId: "cografiya", name: "İqtisadi coğrafiya" },
];
