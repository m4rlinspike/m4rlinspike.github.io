import { Helmet } from "react-helmet-async";
import { Section } from "@/components/Section";

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="The lab is quiet. For now." />
      </Helmet>

      <Section
        eyebrow="$ ls -la lab/"
        title="Nothing running."
        description="The bench stays dark until something is worth keeping."
        className="py-10 sm:py-14 md:py-20"
      >
        <p className="font-mono text-sm text-foreground">
          <span className="text-primary">$</span> no active experiments
        </p>
      </Section>
    </>
  );
}
