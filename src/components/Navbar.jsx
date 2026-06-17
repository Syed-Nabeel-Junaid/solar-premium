import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
 * Navbar — sticky glassmorphism navigation bar with:
 *   - Active route highlighting via useLocation()
 *   - Mobile hamburger menu via useState()
 *   - Framer Motion for mobile menu slide-down animation
 *
 * React concepts demonstrated:
 *   useState  — tracks whether the mobile menu is open or closed
 *   useLocation — reads the current URL path from React Router
 */
function Navbar() {
  // Controls open/closed state of the mobile menu
  const [menuOpen, setMenuOpen] = useState(false);

  // useLocation() returns the current route object e.g. { pathname: "/about" }
  const location = useLocation();

  // Helper: returns active classes if this link matches the current route
  const linkClass = (path) =>
    location.pathname === path
      ? "text-white font-semibold border-b-2 border-amber-400 pb-0.5"
      : "text-gray-400 hover:text-white transition-colors duration-200";

  const navLinks = [
    { to: "/",        label: "Home"    },
    { to: "/about",   label: "About"   },
    { to: "/contact", label: "Contact" },
  ];

  return (
    // The outer wrapper is relative so the mobile dropdown can be positioned below it
    <div className="sticky top-0 z-50">

      {/* ── Main navbar bar ─────────────────────────────────────────────── */}
      <nav className="flex justify-between items-center px-8 md:px-12 py-4 backdrop-blur-md bg-slate-900/80 border-b border-white/10">

        {/* Logo */}
        <Link to="/" className="no-underline">
          <span className="text-white text-2xl font-bold tracking-tight">
            ⚡ Solar
          </span>
        </Link>

        {/* Desktop links — hidden on mobile (hidden md:flex) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`no-underline text-sm ${linkClass(link.to)}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="no-underline bg-amber-500 hover:bg-amber-400 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
          >
            Get a Quote
          </Link>
        </div>

        {/* Hamburger button — visible only on mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
          aria-label="Toggle menu"
        >
          {/* Three lines that animate into an X */}
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white"
          />
        </button>

      </nav>

      {/* ── Mobile dropdown menu ─────────────────────────────────────────── */}
      {/*
       * AnimatePresence lets Framer Motion animate elements as they
       * are REMOVED from the DOM (the exit animation).
       * Without it, the exit animation would be skipped.
       */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-md border-b border-white/10 px-8 py-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)} // close menu on navigate
                className={`no-underline text-base ${linkClass(link.to)}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="no-underline bg-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center mt-2"
            >
              Get a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default Navbar;
