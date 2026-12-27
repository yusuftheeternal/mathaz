import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Hourglass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExamSizeCard } from "@/components/exam-size-card";
import { SubjectIcon } from "@/components/subject-card";
import { EXAM_SIZES } from "@/lib/quiz";
import { getBank, getSubject } from "@/lib/subjects";

export const Route = createFileRoute("/fenn/$fennId/")({
  loader: ({ params }) => {
    const subject = getSubject(params.fennId);
    if (!subject) throw notFound();
    const bank = getBank(subject.id);
    const topics = [...new Set(bank.map((q) => q.topic))].map((topic) => ({
      topic,
      count: bank.filter((q) => q.topic === topic).length,
    }));
    return { subject, questionCount: bank.length, topics };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Fənn tapılmadı — Sınaqçı" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.subject.name} sınaqları — Sınaqçı`;
    const description = `${loaderData.subject.name} üzrə 20, 30 və 50 suallıq sınaqlar. ${loaderData.subject.description}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SubjectPage,
  notFoundComponent: SubjectNotFound,
  errorComponent: SubjectError,
});

function SubjectNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Belə fənn tapılmadı</h1>
      <p className="mt-3 text-muted-foreground">Fənlərin siyahısından birini seçə bilərsən.</p>
      <Button asChild className="mt-8">
        <Link to="/fennler">Bütün fənlər</Link>
      </Button>
    </div>
  );
}

function SubjectError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Səhifə yüklənmədi</h1>
      <p className="mt-3 text-muted-foreground">Bir az sonra yenidən cəhd et.</p>
      <Button
        className="mt-8"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Yenidən cəhd et
      </Button>
    </div>
  );
}

function SubjectPage() {
  const { subject, questionCount, topics } = Route.useLoaderData();
  const ready = questionCount > 0;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-gradient text-navy-foreground">
        <div className="navy-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <Link
            to="/fennler"
            className="inline-flex items-center gap-2 text-sm font-medium text-navy-muted transition-colors hover:text-navy-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Bütün fənlər
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy-foreground text-navy">
              <SubjectIcon id={subject.id} className="size-7" />
            </span>
            <div className="min-w-0">
              <h1 className="text-4xl font-bold sm:text-5xl">{subject.name}</h1>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-navy-muted">
                {subject.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {ready ? (
        <>
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold sm:text-3xl">İmtahan formatını seç</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Suallar {questionCount} suallıq bankdan təsadüfi seçilir. Hər sual üçün orta hesabla
              bir dəqiqə yarım vaxt verilir.
            </p>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {EXAM_SIZES.map((size) => (
                <li key={size}>
                  <ExamSizeCard subjectId={subject.id} size={size} featured={size === 30} />
                </li>
              ))}
            </ul>
          </section>
          <section className="border-t border-border bg-secondary/60">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold sm:text-3xl">Əhatə olunan mövzular</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {topics.map((t) => (
                  <li
                    key={t.topic}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4"
                  >
                    <span className="font-semibold">{t.topic}</span>
                    <span className="shrink-0 text-sm text-muted-foreground">{t.count} sual</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
            <Hourglass className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
            {subject.name} sualları hazırlanır
          </h2>
          <p className="mt-3 text-muted-foreground">
            Bu bölmə tezliklə açılacaq. Hələlik riyaziyyat sınaqları ilə məşq edə bilərsən.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-8">
            <Link to="/fenn/$fennId" params={{ fennId: "riyaziyyat" }}>
              Riyaziyyat sınaqlarına keç
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      )}
    </>
  );
}
