import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { subjects } from "@/lib/subjects";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Şagirdlər üçün onlayn sınaq platforması. Vaxta qarşı işlə, nəticəni dərhal gör,
            səhvlərini izahlarla öyrən.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal">Fənlər</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {subjects.map((s) => (
              <li key={s.id}>
                <Link
                  to="/fenn/$fennId"
                  params={{ fennId: s.id }}
                  className="transition-colors hover:text-foreground"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal">Platforma</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-foreground">
                Ana səhifə
              </Link>
            </li>
            <li>
              <Link to="/fennler" className="transition-colors hover:text-foreground">
                Bütün fənlər
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © 2026 Sınaqçı. Bütün hüquqlar qorunur.
        </p>
      </div>
    </footer>
  );
}
