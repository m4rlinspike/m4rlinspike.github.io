import { Helmet } from "react-helmet-async";
import { Section } from "@/components/Section";
import { ExternalLink, GitBranch, Terminal } from "lucide-react";

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta
          name="description"
          content="Loose experiments and side tools. Some may never make it out of the lab."
        />
        <meta property="og:title" content="lab — m4rlinspike" />
        <meta property="og:description" content="Loose experiments and side tools." />
        <meta property="og:url" content="/projects" />
        <link rel="canonical" href="/projects" />
      </Helmet>

      <Section
        className="!py-10 md:!py-14"
        eyebrow="lab / experiments"
        title="The lab is quiet."
        description="Loose experiments, small side tools, and things that started with a question."
      >
        <div className="relative overflow-hidden border border-border bg-background p-6 sm:p-8 md:p-10">
          <div className="absolute right-6 top-6 text-success/30 sm:right-8 sm:top-8">
            <Terminal className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1} />
          </div>
          <div className="relative max-w-2xl">
            <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success" /> archive_status: [placeholder]
            </div>
            <GitBranch className="mb-4 h-7 w-7 text-primary" />
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Nothing to run just yet.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              [placeholder] Experiments will appear here when they are ready to leave the machine.
            </p>
            <a
              href="https://github.com/m4rlinspike"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              open GitHub <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
