import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { discordInviteUrl } from "@/config";

const nav = [
  { to: "/", label: "home" },
  { to: "/writeups", label: "writeups" },
  { to: "/about", label: "about" },
  { to: "/contact", label: "contact" },
] as const;

const githubUrl = "https://github.com/m4rlinspike";
const externalLinkClass =
  "font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition hover:text-foreground hover:decoration-primary";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="site-container flex min-h-16 items-center justify-between gap-6">
        <Link
          to="/"
          className="shrink-0 font-mono text-sm tracking-tight text-foreground transition hover:text-primary"
          aria-label="m4rlinspike home"
        >
          m4rlinspike@nightshift
        </Link>

        <nav
          className="hidden items-center gap-2 font-mono text-xs lowercase md:flex"
          aria-label="Primary"
        >
          {nav.map((item, index) => (
            <span key={item.to} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-muted-foreground" aria-hidden="true">
                  /
                </span>
              )}
              <Link
                to={item.to}
                aria-current={isActive(item.to) ? "page" : undefined}
                className={`border-b py-1 transition-colors ${
                  isActive(item.to)
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={externalLinkClass}
          >
            github
          </a>
          <a
            href={discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={externalLinkClass}
          >
            discord
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid min-h-11 min-w-11 place-items-center text-foreground transition hover:text-primary md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls={open ? "mobile-primary-navigation" : undefined}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-primary-navigation"
          className="site-container py-4 font-mono text-sm lowercase md:hidden"
          aria-label="Primary"
        >
          <div className="flex flex-col items-start gap-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.to) ? "page" : undefined}
                className={`min-h-11 border-b py-2 ${
                  isActive(item.to)
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`min-h-11 py-2 ${externalLinkClass}`}
            >
              github
            </a>
            <a
              href={discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`min-h-11 py-2 ${externalLinkClass}`}
            >
              discord
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
