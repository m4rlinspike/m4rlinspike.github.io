import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { Section } from "@/components/Section";
import { writeupCategories } from "@/data/writeupCategories";
import { writeups } from "@/lib/writeups";

export default function WriteupsPage() {
  const { category } = useParams();
  const [query, setQuery] = useState("");
  const selectedCategory = writeupCategories.find((item) => item.slug === category);

  const filtered = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();

    return writeups.filter((post) => {
      const matchesCategory = post.category === category;
      const matchesQuery =
        !lowerQuery ||
        post.title.toLowerCase().includes(lowerQuery) ||
        post.excerpt.toLowerCase().includes(lowerQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery));

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  if (!selectedCategory) {
    return <Navigate to="/writeups" replace />;
  }

  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta name="description" content={selectedCategory.description} />
      </Helmet>

      <Section
        eyebrow={`writeups/${selectedCategory.slug}`}
        title={selectedCategory.label}
        description={selectedCategory.description}
        className="writeups-section py-10 sm:py-14 md:py-20"
      >
        <label className="mb-6 block max-w-md">
          <span className="sr-only">Search writeups</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="search this directory"
            className="min-h-11 w-full border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </label>

        <ul className="border-y border-border">
          {filtered.map((post) => (
            <li
              key={`${post.category}/${post.slug}`}
              className="border-b border-border last:border-b-0"
            >
              <Link
                to={`/writeups/${post.category}/${post.slug}`}
                className="group grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6"
              >
                <span>
                  <span className="block text-base text-foreground transition group-hover:text-primary">
                    {post.title}
                  </span>
                  <span className="mt-1 block text-sm text-foreground">{post.excerpt}</span>
                  {post.tags.length > 0 && (
                    <span className="mt-2 block font-mono text-xs text-muted-foreground">
                      {post.tags.map((tag) => `#${tag}`).join(" ")}
                    </span>
                  )}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {post.date
                    ? new Date(post.date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "date not recorded"}{" "}
                  · {post.readingMinutes} min
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="mt-6 text-sm text-foreground">Nothing indexed here.</p>
        )}
      </Section>
    </>
  );
}
