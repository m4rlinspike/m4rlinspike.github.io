import { useLayoutEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import type { SiteTheme } from "@/config";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Resume from "@/pages/Resume";
import WriteupsLanding from "@/pages/WriteupsLanding";
import Writeups from "@/pages/Writeups";
import WriteupDetail from "@/pages/WriteupDetail";
import NotFound from "@/pages/NotFound";

export default function App() {
  const [theme, setTheme] = useState<SiteTheme>(() => {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 18 ? "day" : "night";
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-shell flex min-h-screen flex-col mobile-tap-highlight">
      <SiteHeader />
      <main className="flex-1 pb-16 mobile-safe-bottom md:pb-16">
        <Routes>
          <Route path="/" element={<Home theme={theme} onThemeChange={setTheme} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          <Route
            path="/.secret"
            element={
              <section className="site-container flex min-h-[calc(100vh-8rem)] flex-col items-start justify-center gap-4 font-mono text-sm">
                <p className="text-foreground">
                  <span className="text-primary">$</span> cat .secret
                </p>
                <p className="text-foreground">
                  You found the quiet door. It opens onto more quiet.
                </p>
                <Link
                  to="/"
                  className="min-h-11 py-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                >
                  return home
                </Link>
              </section>
            }
          />
          <Route path="/writeups" element={<WriteupsLanding />} />
          <Route path="/writeups/:category" element={<Writeups />} />
          <Route path="/writeups/:category/:slug" element={<WriteupDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
