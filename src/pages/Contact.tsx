import { Helmet } from "react-helmet-async";
import { Section } from "@/components/Section";
import { profile } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="One address. One public key. No coordinates." />
        <meta property="og:title" content="contact — m4rlinspike" />
        <meta property="og:description" content="One address. One public key. No coordinates." />
        <meta property="og:url" content="/contact" />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <Section
        eyebrow="contact / open channel"
        title="Send a signal."
        description="No forms. No coordinates."
      >
        <div className="max-w-xl space-y-5 border-y border-border py-5 font-mono text-sm">
          <p>
            <span className="mr-3 text-muted-foreground">email</span>
            <a
              href={profile.links.email}
              className="break-all text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
            >
              {profile.email}
            </a>
          </p>
          <p>
            <span className="mr-3 text-muted-foreground">github</span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
            >
              m4rlinspike
            </a>
          </p>
          <p className="text-muted-foreground">PGP key: [placeholder - add public key]</p>
        </div>
      </Section>
    </>
  );
}
