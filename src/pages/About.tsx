import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="A handle. Nothing more." />
        <meta property="og:title" content="about — m4rlinspike" />
        <meta property="og:description" content="A handle. Nothing more." />
        <meta property="og:url" content="/about" />
        <link rel="canonical" href="/about" />
      </Helmet>

      <Section
        eyebrow="about / dossier"
        title="Dossier"
        description="A handle. A student. The rest stays off the record."
      >
        <div className="max-w-xl space-y-4 border-l border-primary pl-5 font-mono text-sm leading-7 text-foreground">
          <p>Known by a handle. Not much else.</p>
          <p>Some nights leave notes. Some don't.</p>
          <p>The archive is more reliable than the narrator.</p>
          <section aria-labelledby="dossier-now">
            <h2 id="dossier-now" className="mb-2 text-foreground">
              <span className="text-primary">$</span> cat now.txt
            </h2>
            <p className="text-muted-foreground">[placeholder copy — edit before publishing]</p>
            <p>Following a thread that may lead nowhere.</p>
            <p>Keeping the signal low.</p>
          </section>
          <Link
            to="/writeups"
            className="inline-flex min-h-11 items-center text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
          >
            browse the writeups
          </Link>
        </div>
      </Section>
    </>
  );
}
