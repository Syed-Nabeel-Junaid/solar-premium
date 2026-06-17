import { motion } from "framer-motion";

/*
 * AboutHero — the top banner of the About page.
 *
 * Differences from the Home Hero:
 *   - No animated blobs (cleaner, more editorial feel)
 *   - Subtitle badge says "Our Story"
 *   - Heading focuses on the company's identity, not a product pitch
 *   - A row of 3 headline numbers anchors the section with credibility
 *
 * The background uses a radial gradient mask layered over the base color.
 * This creates a focused "spotlight" effect — common in Apple/Linear designs.
 */

const highlights = [
  { number: "2009",    label: "Founded"           },
  { number: "50K+",   label: "Installations"      },
  { number: "12",     label: "States Covered"     },
];

function AboutHero() {
  return (
    <div
      className="relative overflow-hidden py-36 px-5 text-center text-white"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,158,11,0.12) 0%, transparent 70%), #0f172a",
      }}
    >
      {/* Subtle top-center glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-amber-400/60 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-sm font-medium mb-8"
        >
          Our Story
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-extrabold leading-tight mb-6"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            background: "linear-gradient(135deg, #ffffff 0%, #fcd34d 60%, #f59e0b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          We Believe Clean Energy<br />Is a Right, Not a Luxury
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-slate-300 text-xl leading-relaxed max-w-2xl mx-auto mb-16"
        >
          Since 2009, Solar has been on a mission to make renewable energy
          accessible, affordable, and beautiful for every home and business.
        </motion.p>

        {/* Highlight numbers row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-10 sm:gap-16"
        >
          {highlights.map((h, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-5xl font-extrabold text-amber-400">{h.number}</span>
              <span className="text-slate-400 text-sm mt-1 tracking-wide">{h.label}</span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}

export default AboutHero;
