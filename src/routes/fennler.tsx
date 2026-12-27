import { createFileRoute } from "@tanstack/react-router";
import { SubjectCard } from "@/components/subject-card";
import { subjects } from "@/lib/subjects";

export const Route = createFileRoute("/fennler")({
  head: () => ({
    meta: [
      { title: "Fənlər — Sınaqçı" },
      {
        name: "description",
        content:
          "Sınaqçıda riyaziyyat, fizika, kimya, Azərbaycan dili və ingilis dili bölmələri. Fənni seç və sınağa başla.",
      },
      { property: "og:title", content: "Fənlər — Sınaqçı" },
      {
        property: "og:description",
        content: "Riyaziyyat, fizika, kimya, Azərbaycan dili və ingilis dili üzrə sınaqlar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubjectsPage,
});

function SubjectsPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Fənlər</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Bütün fənlər</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Fənni seç, sual sayını müəyyən et və sınağa başla. Riyaziyyat üzrə sınaqlar hazırdır,
            digər fənlər tezliklə əlavə olunacaq.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => (
            <li key={s.id}>
              <SubjectCard subject={s} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
