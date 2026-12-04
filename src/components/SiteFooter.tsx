export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="site-container py-5 md:py-6">
        <div>
          <div>
            <p className="font-label text-lg uppercase tracking-[0.12em] text-muted-foreground">
              <span className="text-primary" aria-hidden="true">
                ●
              </span>{" "}
              signal still active
            </p>
            <p className="mt-4 font-mono text-xl tracking-tight text-foreground">
              Keep looking closer.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
