import { Link } from "react-router-dom";
import { latestWriteups } from "@/lib/writeups";

export function SiteFooter() {
  const latestWriteup = latestWriteups[0];

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background py-3 font-mono text-xs"
      style={{ color: "var(--muted)" }}
      aria-label="Terminal status"
    >
      <div className="site-container flex items-center gap-2">
        <span className="shrink-0">
          <span className="mr-1 text-primary" aria-hidden="true">
            ●
          </span>
          online
        </span>
        <span className="shrink-0">| last seen: 03:12</span>
        <span className="min-w-0 flex-1 truncate">
          | latest:{" "}
          {latestWriteup ? (
            <Link
              to={`/writeups/${latestWriteup.category}/${latestWriteup.slug}`}
              className="underline decoration-border underline-offset-2 transition hover:text-foreground hover:decoration-primary"
            >
              {latestWriteup.title}
            </Link>
          ) : (
            "no writeups indexed"
          )}
        </span>
      </div>
    </footer>
  );
}
