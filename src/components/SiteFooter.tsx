import { latestWriteups } from "@/lib/writeups";

export function SiteFooter() {
  const latestWriteup = latestWriteups[0]?.title ?? "no writeups indexed";

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background py-3 font-label text-base text-muted-foreground sm:text-lg"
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
        <span className="min-w-0 flex-1 truncate">| latest: {latestWriteup}</span>
      </div>
    </footer>
  );
}
