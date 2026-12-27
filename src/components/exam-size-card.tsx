import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ListChecks } from "lucide-react";
import { minutesFor, type ExamSize } from "@/lib/quiz";
import type { SubjectId } from "@/lib/subjects";
import { cn } from "@/lib/utils";

const labels: Record<ExamSize, { name: string; note: string }> = {
  20: { name: "Qısa sınaq", note: "Mövzuları tez təkrarlamaq üçün." },
  30: { name: "Standart sınaq", note: "Gündəlik hazırlıq üçün ən uyğun format." },
  50: { name: "Tam imtahan", note: "Əsl imtahan ritmində özünü yoxla." },
};

export function ExamSizeCard({
  subjectId,
  size,
  featured = false,
}: {
  subjectId: SubjectId;
  size: ExamSize;
  featured?: boolean;
}) {
  const label = labels[size];
  return (
    <Link
      to="/fenn/$fennId/imtahan"
      params={{ fennId: subjectId }}
      search={{ sual: size }}
      aria-label={`${size} suallıq imtahan — ${label.name}`}
      className={cn(
        "group flex h-full flex-col rounded-2xl border p-6 transition-all hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring sm:p-7",
        featured
          ? "border-transparent bg-navy-gradient text-navy-foreground shadow-lift"
          : "border-border bg-card text-card-foreground shadow-soft hover:border-brand/40 hover:shadow-lift",
      )}
    >
      <p
        className={cn(
          "text-sm font-semibold",
          featured ? "text-navy-muted" : "text-muted-foreground",
        )}
      >
        {label.name}
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-6xl font-bold tracking-tighter">{size}</span>
        <span className={cn("text-lg font-medium", featured ? "text-navy-muted" : "text-muted-foreground")}>
          sual
        </span>
      </p>
      <p className={cn("mt-3 text-sm leading-relaxed", featured ? "text-navy-muted" : "text-muted-foreground")}>
        {label.note}
      </p>
      <ul className="mt-6 space-y-2.5 text-sm">
        <li className="flex items-center gap-2.5">
          <Clock className="size-4 shrink-0" aria-hidden="true" />
          {minutesFor(size)} dəqiqə vaxt
        </li>
        <li className="flex items-center gap-2.5">
          <ListChecks className="size-4 shrink-0" aria-hidden="true" />
          Hər sualda 4 variant
        </li>
      </ul>
      <span
        className={cn(
          "mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold",
          featured ? "text-navy-foreground" : "text-brand",
        )}
      >
        İmtahanı seç
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
