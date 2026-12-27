import { createFileRoute, Link, notFound, redirect, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ExamRunner } from "@/components/exam-runner";
import { toExamSize } from "@/lib/quiz";
import { getBank, getSubject, hasQuestions } from "@/lib/subjects";

export const Route = createFileRoute("/fenn/$fennId/imtahan")({
  validateSearch: (search: Record<string, unknown>): { sual?: number } => {
    const raw = Number(search["sual"]);
    return Number.isFinite(raw) && raw > 0 ? { sual: raw } : {};
  },
  loader: ({ params }) => {
    const subject = getSubject(params.fennId);
    if (!subject) throw notFound();
    if (!hasQuestions(subject.id)) {
      throw redirect({ to: "/fenn/$fennId", params: { fennId: subject.id } });
    }
    return { subject };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.subject.name} imtahanı — Sınaqçı` : "İmtahan — Sınaqçı";
    const description = "Vaxta qarşı sınaq: cavabla, bitir və nəticəni izahlarla birlikdə gör.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "noindex" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ExamPage,
  notFoundComponent: ExamNotFound,
  errorComponent: ExamError,
});

function ExamNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Belə imtahan tapılmadı</h1>
      <p className="mt-3 text-muted-foreground">Fənlərin siyahısından birini seçə bilərsən.</p>
      <Button asChild className="mt-8">
        <Link to="/fennler">Bütün fənlər</Link>
      </Button>
    </div>
  );
}

function ExamError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">İmtahan yüklənmədi</h1>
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

function ExamPage() {
  const { subject } = Route.useLoaderData();
  const { sual } = Route.useSearch();
  const size = toExamSize(sual);
  return (
    <ExamRunner
      key={`${subject.id}-${size}`}
      subject={subject}
      bank={getBank(subject.id)}
      size={size}
    />
  );
}
