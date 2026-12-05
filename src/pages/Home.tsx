import {
  useEffect,
  useCallback,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { discordInviteUrl, type SiteTheme } from "@/config";
import { latestWriteups } from "@/lib/writeups";

const bootMessage = "initializing session...\nchecking the noise floor...\nready.";
const bootStorageKey = "marlinspike-home-booted";
const handshakeMessage = "connecting...";
const githubUrl = "https://github.com/m4rlinspike";
const terminalCommands = [
  "help",
  "ls",
  "cat about",
  "cat contact",
  "writeups",
  "discord",
  "github",
  "night",
  "day",
  "clear",
  "sudo",
  "cat /etc/shadow",
] as const;

type TerminalLine = {
  text: string;
  href?: string;
  external?: boolean;
};

type TerminalOutput = {
  id: number;
  command: string;
  lines: TerminalLine[];
};

export default function Home({
  theme,
  onThemeChange,
}: {
  theme: SiteTheme;
  onThemeChange: (theme: SiteTheme) => void;
}) {
  const navigate = useNavigate();
  const [booting, setBooting] = useState(
    () =>
      sessionStorage.getItem(bootStorageKey) !== "true" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [bootText, setBootText] = useState("");
  const [handshake, setHandshake] = useState<"idle" | "connecting" | "complete">("idle");
  const [handshakeText, setHandshakeText] = useState("");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [terminalOutput, setTerminalOutput] = useState<TerminalOutput[]>([]);
  const timer = useRef<number | null>(null);
  const handshakeTimers = useRef<Array<() => void>>([]);
  const inviteWindow = useRef<WindowProxy | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const historyDraft = useRef("");
  const outputId = useRef(0);
  const focusPromptAfterBoot = useRef(false);

  const skipBoot = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current);
    sessionStorage.setItem(bootStorageKey, "true");
    setBooting(false);
  }, []);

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

  useEffect(() => {
    if (!booting && focusPromptAfterBoot.current) {
      focusPromptAfterBoot.current = false;
      inputRef.current?.focus();
    }
  }, [booting]);

  useEffect(() => {
    const handleSlashShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target === inputRef.current) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [contenteditable='true']"))
      ) {
        return;
      }

      event.preventDefault();
      if (booting) {
        focusPromptAfterBoot.current = true;
        skipBoot();
      } else {
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleSlashShortcut);
    return () => window.removeEventListener("keydown", handleSlashShortcut);
  }, [booting, skipBoot]);

  const appendOutput = (command: string, lines: TerminalLine[]) => {
    outputId.current += 1;
    setTerminalOutput((output) => [...output, { id: outputId.current, command, lines }]);
  };

  const executeCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = terminalInput.trim();
    if (!command) return;

    setTerminalHistory((history) => [...history, command]);
    setHistoryIndex(-1);
    historyDraft.current = "";
    setTerminalInput("");

    switch (command.toLowerCase()) {
      case "help":
        appendOutput(command, [
          { text: "help       — list commands" },
          { text: "ls         — list the latest writeups" },
          { text: "cat about  — open the dossier", href: "/about" },
          { text: "cat contact — open contact", href: "/contact" },
          { text: "writeups   — open the writeup index", href: "/writeups" },
          { text: "discord    — open the channel", href: discordInviteUrl, external: true },
          { text: "github     — open the source", href: githubUrl, external: true },
          { text: "night      — switch to night mode" },
          { text: "day        — switch to day mode" },
          { text: "clear      — clear terminal output" },
          { text: "sudo       — try your luck" },
          { text: "cat /etc/shadow — read a protected file" },
        ]);
        break;
      case "ls":
        appendOutput(
          command,
          latestWriteups.map((writeup) => ({
            text: writeup.title,
            href: `/writeups/${writeup.category}/${writeup.slug}`,
          })),
        );
        break;
      case "cat about":
        navigate("/about");
        break;
      case "cat contact":
        navigate("/contact");
        break;
      case "writeups":
        navigate("/writeups");
        break;
      case "discord":
        appendOutput(command, [
          { text: "opening discord.gg in a new tab", href: discordInviteUrl, external: true },
        ]);
        window.open(discordInviteUrl, "_blank", "noopener,noreferrer");
        break;
      case "github":
        appendOutput(command, [
          { text: "opening github.com in a new tab", href: githubUrl, external: true },
        ]);
        window.open(githubUrl, "_blank", "noopener,noreferrer");
        break;
      case "night":
        onThemeChange("night");
        appendOutput(command, [{ text: "night mode engaged." }]);
        break;
      case "day":
        onThemeChange("day");
        appendOutput(command, [{ text: "day mode engaged." }]);
        break;
      case "clear":
        setTerminalOutput([]);
        break;
      case "sudo":
        appendOutput(command, [{ text: "nice try." }]);
        break;
      case "cat /etc/shadow":
        appendOutput(command, [{ text: "permission denied." }]);
        break;
      default:
        appendOutput(command, [{ text: `bash: ${command}: command not found` }]);
    }
  };

  const handleTerminalKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const query = terminalInput.trim().toLowerCase();
      const completion = terminalCommands.find((command) => command.startsWith(query));
      if (completion) setTerminalInput(completion);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (terminalHistory.length === 0) return;

      if (historyIndex === -1) historyDraft.current = terminalInput;
      const nextIndex =
        historyIndex === -1 ? terminalHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setTerminalInput(terminalHistory[nextIndex]);
    } else if (event.key === "ArrowDown" && historyIndex !== -1) {
      event.preventDefault();
      const nextIndex = historyIndex + 1;
      if (nextIndex >= terminalHistory.length) {
        setHistoryIndex(-1);
        setTerminalInput(historyDraft.current);
      } else {
        setHistoryIndex(nextIndex);
        setTerminalInput(terminalHistory[nextIndex]);
      }
    }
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
                <p className="pl-4 text-foreground">
                  {theme === "day" ? "student by day." : "student by day. something else by night."}
                </p>
              </section>

              <section className="home-block home-writeups" aria-labelledby="writeups-heading">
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

              <form
                className="home-terminal-prompt flex min-h-7 items-baseline text-foreground"
                onSubmit={executeCommand}
                onClick={() => inputRef.current?.focus()}
              >
                <span className="text-primary">$</span>{" "}
                <label className="sr-only" htmlFor="home-terminal-input">
                  Terminal command
                </label>
                <input
                  ref={inputRef}
                  id="home-terminal-input"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={terminalInput}
                  onChange={(event) => setTerminalInput(event.target.value)}
                  onKeyDown={handleTerminalKeyDown}
                  size={Math.max(1, terminalInput.length)}
                  style={{ width: `${Math.max(1, terminalInput.length)}ch` }}
                  className="terminal-input"
                  aria-describedby="terminal-shortcuts"
                />
                <span className="terminal-cursor" aria-hidden="true" />
                <span id="terminal-shortcuts" className="sr-only">
                  Type help for commands. Press slash to focus this prompt. Use the up and down
                  arrows to browse command history, and Tab to autocomplete.
                </span>
              </form>

              <div
                className="home-terminal-output"
                role="log"
                aria-live="polite"
                aria-label="Terminal output"
              >
                {terminalOutput.map((entry) => (
                  <div key={entry.id}>
                    <p className="text-foreground">
                      <span className="text-primary">$</span> {entry.command}
                    </p>
                    {entry.lines.map((line, index) => (
                      <p key={`${entry.id}-${index}`} className="pl-4 text-foreground">
                        {line.href ? (
                          <a
                            href={line.href}
                            target={line.external ? "_blank" : undefined}
                            rel={line.external ? "noopener noreferrer" : undefined}
                            className="underline decoration-border underline-offset-4 transition hover:decoration-primary"
                          >
                            {line.text}
                          </a>
                        ) : (
                          line.text
                        )}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
