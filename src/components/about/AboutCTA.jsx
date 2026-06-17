import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/*
 * AboutCTA — the closing call-to-action at the bottom of the About page.
 *
 * Different from the Home page CTA:
 *   - Tone is more personal ("join our team" / "start your journey")
 *   - Two paths: become a customer OR join the company
 *   - Link component from React Router (navigates without page reload)
 */
function AboutCTA() {
  return (
    <section className="bg-slate-950 py-28 px-5">
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6"
        >
          Ready to Be Part<br />of the{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #fcd34d, #f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Solar Revolution?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="text-slate-400 text-xl leading-relaxed mb-10"
        >
          Whether you want to power your home with clean energy or join a
          team that's changing the world — we'd love to hear from you.
        </motion.p>

        {/* Two CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Primary — go to Contact */}
          <Link to="/contact" className="no-underline">
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245,158,11,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 rounded-xl text-base font-bold text-white bg-amber-500 hover:bg-amber-400 cursor-pointer transition-colors duration-200"
            >
              Get a Free Quote →
            </motion.div>
          </Link>

          {/* Secondary — softer */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-xl text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 cursor-pointer transition-colors duration-200 backdrop-blur-sm"
          >
            View Open Roles
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}

export default AboutCTA;
