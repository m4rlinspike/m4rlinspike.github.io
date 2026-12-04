import { Link, useLocation } from "react-router-dom";
import { mobileNavItems } from "./mobile-nav";

export function MobileBottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background md:hidden"
      aria-label="Primary mobile navigation"
    >
      <div className="mobile-bottom-nav-bar mx-auto grid max-w-lg grid-cols-4">
        {mobileNavItems.map(({ to, label, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`mobile-nav-item flex min-h-12 items-center justify-center border-t-2 px-1 font-mono text-[10px] lowercase transition-colors ${
                active
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
