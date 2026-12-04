import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";

export default function ProjectDetail() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="Nothing is stored under this name." />
      </Helmet>

      <Section
        eyebrow="lab / not indexed"
        title="No entry."
        description="Nothing is stored under this name."
        className="py-10 sm:py-14 md:py-20"
      >
        <Link
          to="/projects"
          className="inline-flex min-h-11 items-center text-sm text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
        >
          return to lab
        </Link>
      </Section>
    </>
  );
}
