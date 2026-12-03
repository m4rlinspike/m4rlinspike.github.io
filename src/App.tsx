import { Routes, Route, useLocation } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Resume from "@/pages/Resume";
import Projects from "@/pages/Projects";
import ProjectDetail from "@/pages/ProjectDetail";
import WriteupsLanding from "@/pages/WriteupsLanding";
import Writeups from "@/pages/Writeups";
import WriteupDetail from "@/pages/WriteupDetail";
import NotFound from "@/pages/NotFound";

export default function App() {
  const isHomePage = useLocation().pathname === "/";

  return (
    <div
      className={`app-shell flex min-h-screen flex-col mobile-tap-highlight ${isHomePage ? "app-shell-home" : ""}`}
    >
      <SiteHeader />
      <main className={`flex-1 ${isHomePage ? "" : "mobile-safe-bottom"} md:pb-0`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/writeups" element={<WriteupsLanding />} />
          <Route path="/writeups/:category" element={<Writeups />} />
          <Route path="/writeups/:category/:slug" element={<WriteupDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
