import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { discordInviteUrl } from "@/config";
import { writeups } from "@/lib/writeups";

const bootMessage = "initializing session...\nchecking the noise floor...\nready.";
const bootStorageKey = "marlinspike-home-booted";
const handshakeMessage = "connecting...";
const homepageWriteupRefs = [
  { category: "hackthebox", slug: "writer", label: "Writer (HackTheBox)" },
  { category: "hacks", slug: "windows-hacking", label: "Windows Hacking" },
  { category: "cyberdefenders", slug: "fakegpt", label: "FakeGPT (CyberDefenders)" },
] as const;

export default function Home() {
  const [booting, setBooting] = useState(
    () =>
      sessionStorage.getItem(bootStorageKey) !== "true" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [bootText, setBootText] = useState("");
  const [handshake, setHandshake] = useState<"idle" | "connecting" | "complete">("idle");
  const [handshakeText, setHandshakeText] = useState("");
  const timer = useRef<number | null>(null);
  const handshakeTimers = useRef<Array<() => void>>([]);
  const inviteWindow = useRef<WindowProxy | null>(null);
  const homepageWriteups = homepageWriteupRefs.map((reference) => {
    const writeup = writeups.find(
      (entry) =>
        entry.category === reference.category && entry.slug.toLowerCase() === reference.slug,
    );

    if (!writeup) {
      throw new Error(`Homepage writeup not found: ${reference.category}/${reference.slug}`);
    }

    return { ...writeup, displayTitle: reference.label };
  });
  const latestWriteup =
    writeups.filter((writeup) => writeup.date).slice(0, 1)[0]?.title ?? "no dated entries yet";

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

  useEffect(
    () => () => {
      handshakeTimers.current.forEach((clearTimer) => clearTimer());
      inviteWindow.current?.close();
    },
    [],
  );

  const skipBoot = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    sessionStorage.setItem(bootStorageKey, "true");
    setBooting(false);
  };

  const handleJoinClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (handshake !== "idle") {
      event.preventDefault();
      return;
    }

    const destination = window.open("about:blank", "_blank");
    if (!destination) return;

    destination.opener = null;
    inviteWindow.current = destination;
    event.preventDefault();
    setHandshake("connecting");
    setHandshakeText("");

    let position = 0;
    const typingTimer = window.setInterval(() => {
      position += 1;
      setHandshakeText(handshakeMessage.slice(0, position));
      if (position >= handshakeMessage.length) window.clearInterval(typingTimer);
    }, 24);

    const completeTimer = window.setTimeout(() => setHandshake("complete"), 380);
    const redirectTimer = window.setTimeout(() => {
      if (inviteWindow.current && !inviteWindow.current.closed) {
        inviteWindow.current.location.href = discordInviteUrl;
      }
      inviteWindow.current = null;
      handshakeTimers.current = [];
      setHandshake("idle");
    }, 700);

    handshakeTimers.current = [
      () => window.clearInterval(typingTimer),
      () => window.clearTimeout(completeTimer),
      () => window.clearTimeout(redirectTimer),
    ];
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

      <section className="home-screen site-container flex items-center py-4 sm:py-10">
        <div className="home-content w-full font-mono">
          <h1 className="home-wordmark mb-5 sm:mb-10 lg:mb-12">m4rlinspike</h1>

          {booting ? (
            <div className="max-w-xl">
              <span className="sr-only">
                Boot sequence: initializing session, checking the noise floor, ready.
              </span>
              <p
                className="min-h-[7rem] whitespace-pre-line text-sm leading-7 text-foreground/90"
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
            <div className="home-terminal-grid text-sm leading-7">
              <section className="home-block home-whoami" aria-labelledby="whoami-heading">
                <h2 id="whoami-heading" className="text-foreground">
                  <span className="text-primary">$</span> whoami
                </h2>
                <p className="pl-4 text-foreground">m4rlinspike</p>
                <p className="pl-4 text-foreground">student by day. something else by night.</p>
              </section>

              <section className="home-block home-writeups" aria-labelledby="writeups-heading">
                <h2 id="writeups-heading" className="text-foreground">
                  <span className="text-primary">$</span> ls writeups/
                </h2>
                <ul className="mt-1 space-y-0.5 pl-4">
                  {homepageWriteups.map((writeup) => (
                    <li key={`${writeup.category}/${writeup.slug}`}>
                      <Link
                        to={`/writeups/${writeup.category}/${writeup.slug}`}
                        className="text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
                      >
                        {writeup.displayTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="home-block home-status" aria-labelledby="status-heading">
                <h2 id="status-heading" className="text-foreground">
                  <span className="text-primary">$</span> cat status.txt
                </h2>
                <p className="pl-4 text-foreground">still following the thread.</p>
              </section>

              <section className="home-block home-join" aria-labelledby="join-heading">
                <h2 id="join-heading" className="text-foreground">
                  <span className="text-primary">$</span> ./join.sh
                </h2>
                <p className="pl-4 text-foreground">mostly games. a quiet corner for CTFs.</p>
                <p className="pl-4 text-foreground">come as you are.</p>
                <p className="pl-4">
                  <a
                    href={discordInviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleJoinClick}
                    className="text-foreground underline decoration-border underline-offset-4 transition hover:decoration-primary"
                  >
                    {discordInviteUrl.replace(/^https?:\/\//, "")}
                  </a>
                </p>
                {handshake !== "idle" && (
                  <>
                    <p className="pl-4 text-foreground" aria-hidden="true">
                      {handshake === "connecting" ? handshakeText : "[ok] handshake complete"}
                    </p>
                    <p className="sr-only" role="status">
                      {handshake === "connecting"
                        ? "Connecting to Discord."
                        : "Handshake complete. Opening invite."}
                    </p>
                  </>
                )}
              </section>

              <p className="home-terminal-prompt text-foreground" aria-label="terminal prompt">
                <span className="text-primary">$</span>{" "}
                <span className="terminal-cursor" aria-hidden="true" />
              </p>
            </div>
          )}
        </div>
      </section>

      <footer
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background py-3 font-label text-base text-muted-foreground sm:text-lg"
        aria-label="Terminal status"
      >
        <div className="site-container flex items-center gap-2">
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
