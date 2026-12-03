import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { writeups } from "@/lib/writeups";

const bootMessage = "initializing session...\nchecking the noise floor...\nready.";
const bootStorageKey = "marlinspike-home-booted";

export default function Home() {
  const [booting, setBooting] = useState(
    () =>
      sessionStorage.getItem(bootStorageKey) !== "true" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [bootText, setBootText] = useState("");
  const timer = useRef<number | null>(null);
  const latestWriteups = writeups.filter((writeup) => writeup.date).slice(0, 3);
  const latestWriteup = latestWriteups[0]?.title ?? "no dated entries yet";

  useEffect(() => {
    if (!booting) return;

    let position = 0;
    timer.current = window.setInterval(() => {
      position += 1;
      setBootText(bootMessage.slice(0, position));

      if (position >= bootMessage.length) {
        if (timer.current !== null) window.clearInterval(timer.current);
        timer.current = window.setTimeout(() => {
          sessionStorage.setItem(bootStorageKey, "true");
          setBooting(false);
        }, 350);
      }
    }, 22);

    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, [booting]);

  const skipBoot = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    sessionStorage.setItem(bootStorageKey, "true");
    setBooting(false);
  };

  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
        <meta
          name="description"
          content="A quiet corner of the internet. Nothing is quite what it seems."
        />
        <meta property="og:title" content="m4rlinspike" />
        <meta
          property="og:description"
          content="A quiet corner of the internet. Nothing is quite what it seems."
        />
        <meta property="og:url" content="/" />
        <link rel="canonical" href="/" />
      </Helmet>

      <section className="home-screen relative flex items-center px-5 py-4 sm:px-8 sm:py-10">
        <div className="mx-auto w-full max-w-2xl font-mono">
          <div className="home-wordmark relative mb-5 inline-block sm:mb-10">
            <h1 className="relative z-10 text-3xl font-semibold tracking-[0.12em] text-foreground sm:text-5xl">
              m4rlinspike
            </h1>
          </div>

          {booting ? (
            <div className="max-w-xl">
              <span className="sr-only">
                Boot sequence: initializing session, checking the noise floor, ready.
              </span>
              <p
                className="whitespace-pre-line text-sm leading-7 text-foreground/90"
                aria-hidden="true"
              >
                <span className="text-primary">$</span> boot --quiet
                {"\n"}
                {bootText}
                <span className="terminal-cursor" aria-hidden="true" />
              </p>
              <button
                type="button"
                onClick={skipBoot}
                className="mt-5 min-h-11 text-xs text-muted-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
              >
                skip boot
              </button>
            </div>
          ) : (
            <div className="space-y-3 text-sm leading-7 sm:space-y-7">
              <section aria-labelledby="whoami-heading">
                <h2 id="whoami-heading" className="text-foreground">
                  <span className="text-primary">$</span> whoami
                </h2>
                <p className="pl-4 text-foreground">m4rlinspike</p>
                <p className="pl-4 text-muted-foreground">
                  student by day. something else by night.
                </p>
              </section>

              <section aria-labelledby="writeups-heading">
                <h2 id="writeups-heading" className="text-foreground">
                  <span className="text-primary">$</span> ls writeups/
                </h2>
                <ul className="mt-1 space-y-0.5 pl-4">
                  {latestWriteups.map((writeup) => (
                    <li key={`${writeup.category}/${writeup.slug}`}>
                      <Link
                        to={`/writeups/${writeup.category}/${writeup.slug}`}
                        className="text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
                      >
                        {writeup.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="status-heading">
                <h2 id="status-heading" className="text-foreground">
                  <span className="text-primary">$</span> cat status.txt
                </h2>
                <p className="pl-4 text-muted-foreground">
                  [placeholder] currently: pulling at a loose thread.
                </p>
              </section>

              <p className="pt-1 text-foreground" aria-label="terminal prompt">
                <span className="text-primary">$</span>{" "}
                <span className="terminal-cursor" aria-hidden="true" />
              </p>
            </div>
          )}
        </div>
      </section>

      <footer
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-4 py-3 font-mono text-[10px] text-muted-foreground sm:px-8 sm:text-xs"
        aria-label="Terminal status"
      >
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <span className="shrink-0">
            <span className="mr-1 text-primary" aria-hidden="true">
              ●
            </span>
            online
          </span>
          <span className="shrink-0">| last seen: 03:12</span>
          <span className="min-w-0 flex-1 truncate">| latest: {latestWriteup}</span>
        </div>
      </footer>
    </>
  );
}
