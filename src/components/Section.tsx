import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  eyebrowClassName,
  title,
  description,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  eyebrowClassName?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("page-frame site-container w-full py-16 md:py-24", className)}>
      {(eyebrow || title || description) && (
        <div className="section-heading-wrap mb-10 max-w-3xl">
          {eyebrow && (
            <p
              className={`mb-3 font-label text-lg tracking-[0.12em] text-muted-foreground ${eyebrowClassName ?? "uppercase"}`}
            >
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="section-heading-gradient text-3xl font-semibold tracking-tight md:text-4xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-4 text-base text-foreground md:text-lg">{description}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
