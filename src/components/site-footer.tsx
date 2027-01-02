import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { subjects } from "@/lib/subjects";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Logo />
          <h2 className="mt-5 font-sans text-sm font-semibold">
            Haqqımızda
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Mən də sizin kimi dərslərinə hazırlaşan və gələcəyi üçün çalışan
            bir şagirdəm.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Məqsədim müxtəlif fənlərdən testlər hazırlamaq, şagirdlərin
            biliklərini yoxlamasına və imtahanlara daha yaxşı hazırlaşmasına
            kömək etməkdir.
          </p>
          <p className="mt-4 text-sm font-semibold text-foreground">
            MathAZ – Birlikdə öyrənək, birlikdə uğur qazanaq!
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal">
            Fənlər
          </h2>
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
          <h2 className="font-sans text-sm font-semibold tracking-normal">
            Platforma
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-foreground">
                Ana səhifə
              </Link>
            </li>
            <li>
              <Link
                to="/fennler"
                className="transition-colors hover:text-foreground"
              >
                Bütün fənlər
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal">
            Əlaqə
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href="https://t.me/eudaimouna"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                ✈️ Telegram
              </a>
            </li>
            <li>
              <a
                href="mailto:yusifmemmedzade948@gmail.com"
                className="transition-colors hover:text-foreground"
              >
                📧 Gmail
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © 2027 MathAZ. Bütün hüquqlar qorunur.
        </p>
      </div>
    </footer>
  );
}