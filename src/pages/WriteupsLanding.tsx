import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { writeupCategories } from "@/data/writeupCategories";

export default function WriteupsLanding() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content="Fragments from rooms that stayed open." />
      </Helmet>

      <Section
        eyebrow="$ ls -1 writeups/"
        eyebrowClassName="normal-case tracking-normal"
        title="Writeups"
        className="writeups-section py-10 sm:py-14 md:py-20"
      >
        <ul className="border-y border-border">
          {writeupCategories.map((category) => (
            <li key={category.slug} className="border-b border-border last:border-b-0">
              <Link
                to={`/writeups/${category.slug}`}
                className="group grid min-h-20 gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6"
              >
                <span className="font-label text-lg uppercase tracking-wide text-foreground transition group-hover:text-primary">
                  {category.label}
                </span>
                <span className="text-sm text-foreground">{category.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
