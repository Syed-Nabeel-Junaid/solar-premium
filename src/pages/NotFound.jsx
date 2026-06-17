import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";

/*
 * NotFound — 404 page shown for any unmatched URL.
 *
 * Registered in App.jsx as:  <Route path="*" element={<NotFound />} />
 * The "*" wildcard matches every path that no other route matched.
 */
function NotFound() {
  return (
    <PageTransition>
      <main
        className="min-h-screen flex flex-col items-center justify-center text-center px-5 py-20"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(245,158,11,0.08) 0%, transparent 70%), #0f172a",
        }}
      >
        {/* Large 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-[160px] md:text-[220px] font-extrabold leading-none select-none mb-2"
          style={{
            background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </motion.div>

        {/* Amber divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-16 h-1 rounded-full bg-amber-400 mb-8"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Page Not Found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-slate-400 text-lg max-w-md leading-relaxed mb-10"
        >
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </motion.p>

        {/* Navigation options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/" className="no-underline">
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(245,158,11,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl font-bold text-white bg-amber-500 hover:bg-amber-400 cursor-pointer transition-colors duration-200"
            >
              ← Back to Home
            </motion.div>
          </Link>

          <Link to="/contact" className="no-underline">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 cursor-pointer transition-colors duration-200"
            >
              Contact Support
            </motion.div>
          </Link>
        </motion.div>

      </main>
    </PageTransition>
  );
}

export default NotFound;
