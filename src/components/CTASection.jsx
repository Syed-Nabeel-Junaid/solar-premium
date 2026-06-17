import { motion } from "framer-motion";
import ParticleField from "./ParticleField";

/*
 * CTASection — full-width conversion banner at the bottom of the page.
 *
 * Design pattern: "The Last Chance" CTA — after the user has read about
 * features, stats, testimonials and FAQs, this is the final push to act.
 *
 * Visual approach:
 *   - Radial amber glow behind the text (creates urgency / warmth)
 *   - Subtle animated particles (small floating dots)
 *   - Two buttons: primary action + secondary softer action
 *   - Trust micro-copy below the buttons
 */

// Small floating particle dots for background texture
function Particle({ style }) {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration: style.duration,
        delay: style.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute rounded-full bg-amber-400/30 pointer-events-none"
      style={{
        width:  style.size,
        height: style.size,
        top:    style.top,
        left:   style.left,
      }}
    />
  );
}

// Particle configuration — positions chosen to frame the content
const particles = [
  { size: "8px",  top: "15%", left: "10%",  duration: 4,   delay: 0    },
  { size: "5px",  top: "70%", left: "8%",   duration: 5,   delay: 0.5  },
  { size: "10px", top: "20%", left: "85%",  duration: 3.5, delay: 1    },
  { size: "6px",  top: "75%", left: "88%",  duration: 4.5, delay: 0.3  },
  { size: "4px",  top: "45%", left: "5%",   duration: 6,   delay: 1.5  },
  { size: "7px",  top: "50%", left: "92%",  duration: 5.5, delay: 0.8  },
];

function CTASection() {
  return (
    <section className="relative py-32 px-5 overflow-hidden bg-slate-900">

      {/* Ambient amber radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/15 blur-3xl" />
      </div>

      {/* Canvas particle field */}
      <ParticleField count={50} color="245, 158, 11" opacity={0.6} />

      {/* Framer Motion floating particles (kept for larger accent dots) */}
      {particles.map((p, i) => (
        <Particle key={i} style={p} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300 text-sm font-medium mb-8"
        >
          ⚡ Limited time — Free installation this month
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6"
        >
          Ready to Go{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #fcd34d, #f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Solar?
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="text-slate-300 text-xl leading-relaxed mb-10"
        >
          Join 50,000+ homeowners and businesses already saving with
          Solar. Get your free consultation and custom quote today.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(245,158,11,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-xl text-lg font-bold text-white bg-amber-500 hover:bg-amber-400 border-none cursor-pointer transition-colors duration-200"
          >
            Get Free Quote →
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-xl text-lg font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer transition-colors duration-200 backdrop-blur-sm"
          >
            Talk to an Expert
          </motion.button>
        </motion.div>

        {/* Trust micro-copy */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center text-slate-500 text-sm"
        >
          <span>✓ No commitment required</span>
          <span className="hidden sm:block">·</span>
          <span>✓ Quote in 24 hours</span>
          <span className="hidden sm:block">·</span>
          <span>✓ $0 upfront financing available</span>
        </motion.div>

      </div>
    </section>
  );
}

export default CTASection;
