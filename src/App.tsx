import { Routes, Route } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Resume from "@/pages/Resume";
import WriteupsLanding from "@/pages/WriteupsLanding";
import Writeups from "@/pages/Writeups";
import WriteupDetail from "@/pages/WriteupDetail";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <div className="app-shell flex min-h-screen flex-col mobile-tap-highlight">
      <SiteHeader />
      <main className="flex-1 pb-16 mobile-safe-bottom md:pb-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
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
