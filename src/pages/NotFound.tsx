import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
      </Helmet>
      <section className="site-container flex min-h-[calc(100vh-8rem)] flex-col items-start justify-center gap-4 font-mono text-sm">
        <h1 className="font-normal text-foreground">
          <span className="text-primary">$</span> bash: {pathname}: no such file or directory
        </h1>
        <a
          href="/"
          className="min-h-11 py-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
        >
          return home
        </a>
      </section>
    </>
  );
}
