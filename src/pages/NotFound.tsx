import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>m4rlinspike</title>
      </Helmet>
      <div className="site-container flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="w-full max-w-md text-center">
          <p className="font-label text-lg uppercase tracking-[0.12em] text-primary">error / 404</p>

          <h1 className="mt-3 font-display text-5xl font-semibold">Page not found</h1>

          <p className="mt-3 text-sm text-foreground">Nothing is indexed at this address.</p>

          <a
            href="/"
            className="mt-6 inline-flex min-h-11 items-center justify-center text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
          >
            return home
          </a>
        </div>
      </div>
    </>
  );
}
