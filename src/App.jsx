import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar            from "./components/Navbar";
import Footer            from "./components/Footer";
import ScrollProgressBar from "./components/ScrollProgressBar";

/*
 * Lazy-loaded page components.
 *
 * lazy(() => import("./pages/Home")) means:
 *   - Home.jsx and ALL its imports are split into a SEPARATE JS chunk.
 *   - That chunk is only downloaded when the user first visits that route.
 *   - On the initial page load, only the current route's chunk is fetched.
 *
 * Before (Phase 1–7): all three pages loaded at once → one large bundle.
 * After (Phase 8):    each page is its own chunk → initial load is smaller.
 *
 * Suspense is required as the loading boundary while the chunk downloads.
 * The fallback shows during the very first visit to a route.
 */
const Home    = lazy(() => import("./pages/Home"));
const About   = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

/*
 * PageLoader — shown while a lazy page chunk is downloading.
 * Matches the dark background so there's no white flash.
 */
function PageLoader() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
        <p className="text-slate-500 text-sm">Loading…</p>
      </div>
    </div>
  );
}

/*
 * AppContent — inner layout with access to React Router's context.
 * Must be a child of <BrowserRouter> to use useLocation().
 */
function AppContent() {
  const location = useLocation();

  return (
    <>
      <ScrollProgressBar />

      {/* id="main-content" is the target of the skip-to-content link in index.html */}
      <a id="main-content" className="sr-only" aria-hidden="true" tabIndex={-1} />

      <Navbar />

      {/*
       * Suspense wraps AnimatePresence so lazy chunks show the PageLoader
       * while downloading, then animate in once ready.
       */}
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"        element={<Home    />} />
            <Route path="/about"   element={<About   />} />
            <Route path="/contact" element={<Contact />} />
            {/* Catch-all: any unmatched URL shows the 404 page */}
            <Route path="*"        element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
