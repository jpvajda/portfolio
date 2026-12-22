import React from "react";
import { Helmet } from "react-helmet";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import WorkMarquee from "./components/WorkMarquee";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="App">
      <Helmet>
        <html lang="en" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="John P. Vajda - Developer Experience & Product Led Growth Leader. Portfolio showcasing competencies, technical skills, and certifications in developer relations, PLG, and engineering leadership."
        />
        <meta
          name="keywords"
          content="Developer Relations, Developer Experience, Product Led Growth, PLG, Product Management, Engineering Leadership, JavaScript, TypeScript, Python, API Development"
        />
        <meta name="author" content="John P. Vajda" />
        <meta
          property="og:title"
          content="John P. Vajda - Developer Experience & Product Leader Portfolio"
        />
        <meta
          property="og:description"
          content="Portfolio showcasing Developer Relations, Product Led Growth, and Engineering Leadership expertise."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://johnpvajda.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="John P. Vajda - Developer Experience & Product Leader"
        />
        <meta
          name="twitter:description"
          content="Portfolio showcasing Developer Relations, Product Led Growth, and Engineering Leadership expertise."
        />
        <link rel="canonical" href="https://johnpvajda.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <title>
          John P. Vajda - Developer Experience & Product Leader Portfolio
        </title>
      </Helmet>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-terminal-green focus:text-terminal-bg-primary focus:font-mono focus:rounded"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>
      <ScrollManager />
      <NavBar />
      <WorkMarquee />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/competencies/:slug"
            element={<DetailPage section="competencies" />}
          />
          <Route path="/skills/:slug" element={<DetailPage section="skills" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
