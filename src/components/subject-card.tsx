import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Atom,
  Calculator,
  FlaskConical,
  Languages,
  PenLine,
  Landmark,
  BookOpen,
  Globe,
  Code,
  Dna
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getBank, type Subject, type SubjectId } from "@/lib/subjects";

const icons: Record<SubjectId, LucideIcon> = {
  riyaziyyat: Calculator,
  fizika: Atom,
  kimya: FlaskConical,
  "azerbaycan-dili": PenLine,
  "ingilis-dili": Languages,
  tarix: Landmark,
  edebiyyat: BookOpen,
  cografiya: Globe,
  informatika: Code,
  biologiya: Dna,
};

export function SubjectIcon({ id, className }: { id: SubjectId; className?: string }) {
  const Icon = icons[id];
  return <Icon className={className} aria-hidden="true" />;
}

export function SubjectCard({ subject }: { subject: Subject }) {
  const count = getBank(subject.id).length;
  const ready = count > 0;
  return (
    <Link
      to="/fenn/$fennId"
      params={{ fennId: subject.id }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={
            ready
              ? "grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground"
              : "grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground"
          }
        >
          <SubjectIcon id={subject.id} className="size-6" />
        </span>
        {ready ? (
          <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
            Aktivdir
          </span>
        ) : (
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            Tezliklə
          </span>
        )}
      </div>
      <h3 className="mt-5 text-xl font-semibold">{subject.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subject.description}</p>
      <div className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
        <span className={ready ? "text-brand" : "text-muted-foreground"}>
          {ready ? `${count} sual · 3 imtahan formatı` : "Suallar hazırlanır"}
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
