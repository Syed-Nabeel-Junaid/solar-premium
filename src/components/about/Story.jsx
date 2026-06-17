import { motion } from "framer-motion";

/*
 * Story — "Our Story" narrative section.
 *
 * Layout: text on the left, decorative visual placeholder on the right.
 * The placeholder uses CSS gradients and geometric shapes to create
 * an abstract "solar" visual without needing real images.
 *
 * This is a common pattern for early-stage product sites — ship fast,
 * replace with real photography later.
 */

function StoryVisual() {
  return (
    /*
     * Pure CSS abstract solar illustration.
     * Three concentric animated rings around a central glowing circle.
     * All built with border-radius: 50% (circles) and CSS transforms.
     */
    <div className="relative w-full h-80 flex items-center justify-center">

      {/* Outer ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-64 h-64 rounded-full border border-amber-400/20"
      />

      {/* Middle ring — rotates opposite direction */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute w-48 h-48 rounded-full border border-amber-400/30"
        style={{ borderStyle: "dashed" }}
      />

      {/* Inner ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute w-32 h-32 rounded-full border border-amber-400/40"
      />

      {/* Center glow sphere */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
        style={{
          background: "radial-gradient(circle, #fcd34d, #f59e0b)",
          boxShadow: "0 0 40px rgba(245,158,11,0.5), 0 0 80px rgba(245,158,11,0.2)",
        }}
      >
        ☀️
      </motion.div>

      {/* Orbiting dot */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute w-64 h-64 rounded-full"
        style={{ transformOrigin: "center" }}
      >
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-amber-400 shadow-lg"
          style={{ boxShadow: "0 0 12px rgba(245,158,11,0.8)" }}
        />
      </motion.div>

    </div>
  );
}

function Story() {
  return (
    <section className="bg-slate-900 py-28 px-5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: narrative text ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">
            How We Started
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Our Story
          </h2>

          {/* Story paragraphs — staggered fade in */}
          {[
            "Solar was founded in 2009 by two electrical engineers who watched their parents pay $400/month electricity bills while the Arizona sun beat down on their roof. They knew the technology existed to fix it — it just wasn't accessible.",
            "Starting with 12 residential installations in Phoenix, the team spent their first three years perfecting the installation process and building monitoring software that customers actually wanted to use.",
            "By 2015, Solar had expanded to 5 states and completed over 8,000 installations. The real breakthrough came with our proprietary SmartGrid software — now used by 50,000+ households to manage energy in real time.",
            "Today we operate in 12 states, employ 340 people, and remain obsessively focused on the same goal we started with: making clean energy simple, affordable, and accessible for everyone.",
          ].map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="text-slate-400 leading-relaxed mb-5 last:mb-0"
            >
              {para}
            </motion.p>
          ))}
        </motion.div>

        {/* ── Right: abstract solar visual ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center"
        >
          <div className="w-full max-w-sm bg-slate-800/50 border border-white/10 rounded-3xl p-8">
            <StoryVisual />
            <div className="text-center mt-4">
              <p className="text-slate-400 text-sm">
                Our SmartGrid technology powers
              </p>
              <p className="text-white font-bold text-lg">50,000+ homes daily</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Story;
