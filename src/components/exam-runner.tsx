import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock,
  Flag,
  Lightbulb,
  RotateCcw,
  X,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  formatClock,
  minutesFor,
  pickQuestions,
  scoreTest,
  topicBreakdown,
  type Answers,
  type ExamSize,
  type Question,
} from "@/lib/quiz";
import type { Subject } from "@/lib/subjects";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];

type Phase = "ready" | "running" | "done";

type Props = { subject: Subject; bank: Question[]; size: ExamSize };

export function ExamRunner({ subject, bank, size }: Props) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const limitMs = minutesFor(size) * 60_000;

  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      const t = Date.now();
      if (t - startedAt >= limitMs) {
        setElapsedMs(limitMs);
        setTimedOut(true);
        setConfirmOpen(false);
        setPhase("done");
        window.scrollTo({ top: 0 });
      } else {
        setNow(t);
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [phase, startedAt, limitMs]);

  useEffect(() => {
    if (phase !== "running") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  function start() {
    const t = Date.now();
    setQuestions(pickQuestions(bank, size));
    setAnswers({});
    setIndex(0);
    setTimedOut(false);
    setStartedAt(t);
    setNow(t);
    setPhase("running");
    window.scrollTo({ top: 0 });
  }

  function finish() {
    setElapsedMs(Math.min(limitMs, Date.now() - startedAt));
    setConfirmOpen(false);
    setPhase("done");
    window.scrollTo({ top: 0 });
  }

  if (phase === "ready") {
    return <ReadyScreen subject={subject} size={size} onStart={start} />;
  }

  if (phase === "done") {
    return (
      <ResultScreen
        subject={subject}
        size={size}
        questions={questions}
        answers={answers}
        elapsedMs={elapsedMs}
        timedOut={timedOut}
        onRetry={start}
      />
    );
  }

  const question = questions[index];
  if (!question) return null;

  const remainingMs = Math.max(0, limitMs - (now - startedAt));
  const answered = questions.filter((q) => answers[q.id] !== undefined).length;
  const unanswered = questions.length - answered;
  const isLast = index === questions.length - 1;
  const low = remainingMs <= Math.min(5 * 60_000, limitMs * 0.1);
  const chosen = answers[question.id];

  return (
    <div className="bg-secondary/60">
      <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {subject.name} · {size} suallıq imtahan
            </p>
            <p className="text-xs text-muted-foreground">
              {answered} / {questions.length} cavablanıb
            </p>
          </div>
          <div
            role="timer"
            aria-label="Qalan vaxt"
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-display text-lg font-bold tabular-nums",
              low ? "bg-destructive/10 text-destructive" : "bg-primary text-primary-foreground",
            )}
          >
            <Clock className="size-4" aria-hidden="true" />
            {formatClock(remainingMs)}
          </div>
        </div>
        <div className="h-1 bg-muted" aria-hidden="true">
          <div
            className="h-full bg-brand transition-[width] duration-300"
            style={{ width: `${(answered / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:py-10">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-brand">
              Sual {index + 1} / {questions.length}
            </p>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              {question.topic}
            </span>
          </div>
          <h1 id="question-text" className="mt-5 text-2xl font-semibold leading-snug sm:text-3xl">
            {question.text}
          </h1>

          <div role="radiogroup" aria-labelledby="question-text" className="mt-7 grid gap-3">
            {question.options.map((option, i) => {
              const selected = chosen === i;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: i }))}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left text-base font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring sm:px-5 sm:py-4",
                    selected
                      ? "border-brand bg-brand/5 text-foreground"
                      : "border-border bg-card hover:border-brand/50 hover:bg-accent/50",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-lg text-sm font-bold",
                      selected ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="min-w-0">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
            <Button
              variant="outline"
              size="lg"
              className="px-4"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft aria-hidden="true" />
              Əvvəlki
            </Button>
            {isLast ? (
              <Button
                variant="brand"
                size="lg"
                className="px-5"
                onClick={() => (unanswered > 0 ? setConfirmOpen(true) : finish())}
              >
                <Flag aria-hidden="true" />
                İmtahanı bitir
              </Button>
            ) : (
              <Button
                size="lg"
                className="px-5"
                onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                Növbəti
                <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-border bg-card p-5 shadow-soft lg:sticky lg:top-40">
          <h2 className="font-sans text-sm font-semibold tracking-normal">Suallar</h2>
          <ul className="mt-4 grid grid-cols-8 gap-2 sm:grid-cols-10 lg:grid-cols-5">
            {questions.map((q, i) => {
              const done = answers[q.id] !== undefined;
              const current = i === index;
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Sual ${i + 1}${done ? ", cavablanıb" : ", cavablanmayıb"}`}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "grid aspect-square w-full place-items-center rounded-lg text-sm font-semibold tabular-nums transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
                      done
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-accent",
                      current && "ring-2 ring-brand ring-offset-2 ring-offset-card",
                    )}
                  >
                    {i + 1}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-primary" aria-hidden="true" />
              Cavablanıb
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-muted" aria-hidden="true" />
              Cavablanmayıb
            </span>
          </div>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => (unanswered > 0 ? setConfirmOpen(true) : finish())}
          >
            <Flag aria-hidden="true" />
            Bitir və nəticəyə bax
          </Button>
        </aside>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>İmtahanı bitirmək istəyirsən?</AlertDialogTitle>
            <AlertDialogDescription>
              {unanswered} sual cavabsız qalıb. Cavabsız suallar səhv kimi sayılacaq.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Davam et</AlertDialogCancel>
            <AlertDialogAction onClick={finish}>Bəli, bitir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function ReadyScreen({
  subject,
  size,
  onStart,
}: {
  subject: Subject;
  size: ExamSize;
  onStart: () => void;
}) {
  const rules = [
    `${size} sual, hər birində 4 variant və yalnız bir düzgün cavab.`,
    `Vaxt: ${minutesFor(size)} dəqiqə. Vaxt bitəndə imtahan avtomatik yekunlaşır.`,
    "Suallar arasında sərbəst keçə və cavabını dəyişə bilərsən.",
    "Cavabsız qalan suallar səhv kimi sayılır.",
  ];
  return (
    <div className="bg-secondary/60">
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">{subject.name}</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{size} suallıq imtahan</h1>
          <dl className="mt-7 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-secondary px-5 py-4">
              <dt className="text-sm text-muted-foreground">Sual sayı</dt>
              <dd className="mt-1 font-display text-3xl font-bold">{size}</dd>
            </div>
            <div className="rounded-xl bg-secondary px-5 py-4">
              <dt className="text-sm text-muted-foreground">Vaxt</dt>
              <dd className="mt-1 font-display text-3xl font-bold">{minutesFor(size)} dəq</dd>
            </div>
          </dl>
          <h2 className="mt-8 font-sans text-sm font-semibold tracking-normal">Qaydalar</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {rules.map((rule) => (
              <li key={rule} className="flex gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                {rule}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="brand" size="xl" className="sm:flex-1" onClick={onStart}>
              İmtahana başla
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link to="/fenn/$fennId" params={{ fennId: subject.id }}>
                Geri
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultScreen({
  subject,
  size,
  questions,
  answers,
  elapsedMs,
  timedOut,
  onRetry,
}: {
  subject: Subject;
  size: ExamSize;
  questions: Question[];
  answers: Answers;
  elapsedMs: number;
  timedOut: boolean;
  onRetry: () => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const score = scoreTest(questions, answers);
  const topics = topicBreakdown(questions, answers);
  const mistakes = questions.filter((q) => answers[q.id] !== q.correct);
  const shown = showAll ? questions : mistakes;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const messages = {
    Əla: "Əla nəticə! Mövzuları çox yaxşı bilirsən.",
    Yaxşı: "Yaxşı nəticə. Bir neçə mövzunu təkrarlasan, daha da yaxşı olacaq.",
    Kafi: "Pis deyil, amma aşağıdakı izahları diqqətlə oxumağa dəyər.",
    Zəif: "Narahat olma — izahları oxu və yenidən cəhd et.",
  } as const;

  return (
    <div className="bg-secondary/60">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <section className="relative overflow-hidden rounded-3xl bg-navy-gradient p-6 text-navy-foreground shadow-lift sm:p-10">
          <div className="navy-grid absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-8 sm:flex-row sm:items-center">
            <div className="relative size-40 shrink-0">
              <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  className="stroke-navy-foreground/15"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - score.percent / 100)}
                  className="stroke-navy-foreground"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <p className="font-display text-4xl font-extrabold tabular-nums" data-testid="percent">
                  {score.percent}%
                </p>
              </div>
            </div>
            <div className="min-w-0 text-center sm:text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-navy-muted">
                {subject.name} · {size} suallıq imtahan
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Nəticən: {score.grade}</h1>
              <p className="mt-3 text-lg text-navy-muted">
                {timedOut ? "Vaxt bitdi, imtahan avtomatik yekunlaşdı. " : ""}
                {messages[score.grade]}
              </p>
              <p className="mt-4 font-display text-2xl font-bold" data-testid="score">
                {score.correct} / {score.total} bal
              </p>
            </div>
          </div>
        </section>

        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat icon={<CircleCheck className="size-5 text-success" aria-hidden="true" />} label="Düzgün" value={String(score.correct)} />
          <Stat icon={<CircleX className="size-5 text-destructive" aria-hidden="true" />} label="Səhv" value={String(score.wrong)} />
          <Stat icon={<CircleDashed className="size-5 text-muted-foreground" aria-hidden="true" />} label="Cavabsız" value={String(score.skipped)} />
          <Stat icon={<Clock className="size-5 text-brand" aria-hidden="true" />} label="Sərf olunan vaxt" value={formatClock(elapsedMs)} />
        </dl>

        <section className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-8">
          <h2 className="text-xl font-bold">Mövzular üzrə nəticə</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {topics.map((t) => {
              const pct = Math.round((t.correct / t.total) * 100);
              return (
                <li key={t.topic}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold">{t.topic}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {t.correct} / {t.total}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button variant="brand" size="xl" onClick={onRetry}>
            <RotateCcw aria-hidden="true" />
            Yenidən cəhd et
          </Button>
          <Button asChild variant="outline" size="xl">
            <Link to="/fenn/$fennId" params={{ fennId: subject.id }}>
              Başqa format seç
            </Link>
          </Button>
        </div>

        <section className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {showAll ? "Bütün suallar" : "Səhvlərin izahı"}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {mistakes.length === 0
                  ? "Heç bir səhvin yoxdur. Təbriklər!"
                  : `${mistakes.length} sualda səhv etmisən və ya cavab verməmisən.`}
              </p>
            </div>
            <Button variant="outline" onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Yalnız səhvləri göstər" : "Bütün sualları göstər"}
            </Button>
          </div>

          <ol className="mt-6 space-y-4">
            {shown.map((q) => {
              const chosen = answers[q.id];
              const right = chosen === q.correct;
              return (
                <li key={q.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                      Sual {questions.indexOf(q) + 1}
                    </span>
                    <span className="rounded-full bg-accent px-2.5 py-1 text-accent-foreground">
                      {q.topic}
                    </span>
                    {right ? (
                      <span className="rounded-full bg-success/10 px-2.5 py-1 text-success">Düzgün</span>
                    ) : chosen === undefined ? (
                      <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                        Cavabsız
                      </span>
                    ) : (
                      <span className="rounded-full bg-destructive/10 px-2.5 py-1 text-destructive">
                        Səhv
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug sm:text-xl">{q.text}</h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((option, i) => {
                      const isCorrect = i === q.correct;
                      const isChosenWrong = i === chosen && !isCorrect;
                      return (
                        <li
                          key={option}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium",
                            isCorrect && "border-success/40 bg-success/10",
                            isChosenWrong && "border-destructive/40 bg-destructive/10",
                            !isCorrect && !isChosenWrong && "border-border text-muted-foreground",
                          )}
                        >
                          <span
                            className={cn(
                              "grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold",
                              isCorrect && "bg-success text-success-foreground",
                              isChosenWrong && "bg-destructive text-destructive-foreground",
                              !isCorrect && !isChosenWrong && "bg-muted text-muted-foreground",
                            )}
                          >
                            {isCorrect ? (
                              <Check className="size-4" aria-hidden="true" />
                            ) : isChosenWrong ? (
                              <X className="size-4" aria-hidden="true" />
                            ) : (
                              LETTERS[i]
                            )}
                          </span>
                          <span className="min-w-0">
                            {option}
                            {isCorrect && <span className="sr-only"> — düzgün cavab</span>}
                            {isChosenWrong && <span className="sr-only"> — sənin cavabın</span>}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-4 flex gap-3 rounded-xl bg-accent px-4 py-3.5 text-sm leading-relaxed text-accent-foreground">
                    <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <p>
                      <span className="font-semibold">İzah: </span>
                      {q.explanation}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd className="mt-2 font-display text-3xl font-bold tabular-nums">{value}</dd>
    </div>
  );
}
