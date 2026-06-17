import { motion } from "framer-motion";

/*
 * ContactHero — slim page banner for the Contact page.
 *
 * Intentionally shorter than the Home/About heroes.
 * The contact page is task-focused — users arrive to DO something,
 * so we get out of the way quickly and lead them to the form.
 */
function ContactHero() {
  return (
    <div
      className="relative overflow-hidden py-28 px-5 text-center text-white"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(245,158,11,0.10) 0%, transparent 70%), #0f172a",
      }}
    >
      {/* Thin top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-amber-400/50 to-transparent" />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-sm font-medium mb-7"
        >
          📬 Get in Touch
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-extrabold leading-tight mb-5"
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            background: "linear-gradient(135deg, #ffffff 0%, #fcd34d 60%, #f59e0b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Let's Start Your<br />Solar Journey
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-slate-300 text-lg leading-relaxed"
        >
          Fill out the form and a solar advisor will reach out within
          24 hours with a custom quote — no commitment required.
        </motion.p>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}

export default ContactHero;
