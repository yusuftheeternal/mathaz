import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, Gauge, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExamSizeCard } from "@/components/exam-size-card";
import { SubjectCard } from "@/components/subject-card";
import { EXAM_SIZES } from "@/lib/quiz";
import { getBank, subjects } from "@/lib/subjects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sınaqçı — şagirdlər üçün onlayn sınaq platforması" },
      {
        name: "description",
        content:
          "Riyaziyyat, fizika, kimya, Azərbaycan dili və ingilis dili üzrə 20, 30 və 50 suallıq sınaqlar. Taymer, avtomatik yoxlama, bal və izahlar.",
      },
      { property: "og:title", content: "Sınaqçı — şagirdlər üçün onlayn sınaq platforması" },
      {
        property: "og:description",
        content: "Vaxta qarşı işlə, nəticəni dərhal gör, səhvlərini izahlarla öyrən.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Timer,
    title: "Geri sayan taymer",
    text: "Hər imtahanın öz vaxtı var. Vaxt bitəndə imtahan avtomatik yekunlaşır.",
  },
  {
    icon: CheckCircle2,
    title: "Avtomatik yoxlama",
    text: "Cavabların dərhal yoxlanılır, gözləməyə və əl ilə hesablamağa ehtiyac qalmır.",
  },
  {
    icon: Gauge,
    title: "Bal və faiz",
    text: "Düzgün, səhv və buraxılmış sualların sayını, yekun balını və faizini görürsən.",
  },
  {
    icon: BookOpenCheck,
    title: "Ətraflı izahlar",
    text: "Səhv etdiyin hər sual üçün addım-addım izah göstərilir ki, mövzunu öyrənəsən.",
  },
];

const sampleOptions = [
  { letter: "A", text: "x = 2", chosen: false },
  { letter: "B", text: "x = 7", chosen: true },
  { letter: "C", text: "x = 14", chosen: false },
  { letter: "D", text: "x = 4", chosen: false },
];

function Index() {
  const mathCount = getBank("riyaziyyat").length;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-gradient text-navy-foreground">
        <div className="navy-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/20 bg-navy-foreground/5 px-3.5 py-1.5 text-sm font-medium text-navy-muted">
              <span className="size-2 rounded-full bg-success" aria-hidden="true" />
              Riyaziyyat sınaqları aktivdir
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              İmtahana hazırlığın ən rahat yolu
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-muted">
              Sınaqçı ilə əsl imtahan şəraitində özünü yoxla: sual sayını seç, vaxta qarşı işlə,
              balını dərhal gör və səhvlərini izahlarla öyrən.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="onNavy" size="xl">
                <Link to="/fenn/$fennId" params={{ fennId: "riyaziyyat" }}>
                  Riyaziyyat testinə başla
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="navyGhost" size="xl">
                <Link to="/fennler">Bütün fənlər</Link>
              </Button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-navy-foreground/15 pt-8">
              <div>
                <dt className="text-sm text-navy-muted">Fənn</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{subjects.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-navy-muted">İmtahan formatı</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{EXAM_SIZES.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-navy-muted">Riyaziyyat sualı</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{mathCount}</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
            <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-lift sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Riyaziyyat · Sual 7 / 30
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold tabular-nums text-primary-foreground">
                  <Clock className="size-3.5" />
                  34:12
                </span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-1/4 rounded-full bg-brand" />
              </div>
              <p className="mt-6 font-display text-xl font-semibold leading-snug">
                3x − 5 = x + 9 tənliyinin kökü neçədir?
              </p>
              <ul className="mt-5 space-y-2.5">
                {sampleOptions.map((o) => (
                  <li
                    key={o.letter}
                    className={
                      o.chosen
                        ? "flex items-center gap-3 rounded-xl border border-brand bg-brand/5 px-4 py-3 text-sm font-semibold"
                        : "flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-medium"
                    }
                  >
                    <span
                      className={
                        o.chosen
                          ? "grid size-7 shrink-0 place-items-center rounded-lg bg-brand text-xs font-bold text-brand-foreground"
                          : "grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-xs font-bold text-muted-foreground"
                      }
                    >
                      {o.letter}
                    </span>
                    {o.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-6 -left-3 hidden rounded-2xl bg-card px-5 py-4 text-card-foreground shadow-lift sm:block">
              <p className="text-xs font-medium text-muted-foreground">Yekun nəticə</p>
              <p className="mt-0.5 font-display text-2xl font-bold">
                27 / 30 <span className="text-success">· 90%</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Fənlər</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Hazırlaşmaq istədiyin fənni seç</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Riyaziyyat üzrə sınaqlar artıq hazırdır. Digər fənlərin sualları hazırlanır.
            </p>
          </div>
          <Button asChild variant="outline" className="self-start sm:self-auto">
            <Link to="/fennler">
              Bütün fənlər
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => (
            <li key={s.id}>
              <SubjectCard subject={s} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
              İmtahan formatları
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">20, 30 və ya 50 sual — seçim sənindir</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Suallar hər dəfə bankdan təsadüfi seçilir, ona görə hər sınaq fərqli olur.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {EXAM_SIZES.map((size) => (
              <li key={size}>
                <ExamSizeCard subjectId="riyaziyyat" size={size} featured={size === 30} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Necə işləyir</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Yalnız yoxlamır, həm də öyrədir</h2>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <li key={f.title}>
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                <f.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-navy-gradient px-6 py-14 text-navy-foreground sm:px-12 sm:py-16">
          <div className="navy-grid absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold sm:text-4xl">İlk sınağına indi başla</h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-muted">
                Qeydiyyat tələb olunmur. Sual sayını seç və biliyini yoxla.
              </p>
            </div>
            <Button asChild variant="onNavy" size="xl">
              <Link to="/fenn/$fennId" params={{ fennId: "riyaziyyat" }}>
                Riyaziyyatdan başla
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
