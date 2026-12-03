import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";

export default function ResumePage() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="This archive has nothing to disclose." />
        <meta property="og:title" content="archive — m4rlinspike" />
        <meta property="og:description" content="This archive has nothing to disclose." />
        <meta property="og:url" content="/resume" />
        <link rel="canonical" href="/resume" />
      </Helmet>

      <Section
        eyebrow="archive / unavailable"
        title="No file here."
        description="[placeholder] This route is intentionally quiet."
      >
        <Link
          to="/writeups"
          className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
        >
          return to the writeups
        </Link>
      </Section>
    </>
  );
}
