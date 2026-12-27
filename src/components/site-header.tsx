import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const navLink =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label="Sınaqçı — ana səhifə" className="shrink-0 text-foreground">
          <Logo />
        </Link>
        <nav aria-label="Əsas menyu" className="flex items-center gap-1">
          <Link to="/" activeOptions={{ exact: true }} className={`${navLink} hidden sm:block`}>
            Ana səhifə
          </Link>
          <Link to="/fennler" className={navLink}>
            Fənlər
          </Link>
          <Button asChild variant="brand" className="ml-1 sm:ml-2">
            <Link to="/fenn/$fennId" params={{ fennId: "riyaziyyat" }}>
              Testə başla
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
