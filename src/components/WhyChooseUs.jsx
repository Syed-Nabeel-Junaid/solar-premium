import { motion } from "framer-motion";

/*
 * WhyChooseUs — benefit-focused section with a two-column layout.
 *
 * Layout pattern:
 *   Left column  — section text + a highlighted quote
 *   Right column — 2×2 grid of benefit cards
 *
 * This is a common "feature bento" layout used by Stripe, Linear, Vercel.
 */

const benefits = [
  {
    icon: "🛡️",
    title: "Rock-Solid Reliability",
    description:
      "Our panels are tested to withstand extreme weather. 99.9% uptime guaranteed with remote diagnostics.",
  },
  {
    icon: "🌱",
    title: "Truly Sustainable",
    description:
      "Every installation offsets an average of 4 tons of CO₂ per year — equivalent to planting 100 trees.",
  },
  {
    icon: "🤖",
    title: "Smart Technology",
    description:
      "AI-powered energy management learns your usage patterns and automatically optimizes consumption.",
  },
  {
    icon: "💰",
    title: "Real Cost Savings",
    description:
      "Most customers see ROI within 5 years. Average savings of $1,800/year on electricity bills.",
  },
];

// Variants for the card grid stagger animation
const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden:  { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function WhyChooseUs() {
  return (
    <section className="bg-slate-950 py-28 px-5">
      <div className="max-w-6xl mx-auto">

        {/*
         * Two-column layout on desktop, stacked on mobile.
         * gap-16 gives generous breathing room between columns.
         */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left column: text ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Why Solar?
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Why Choose <br />
              <span className="text-amber-400">Us</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              We don't just install solar panels. We deliver a complete
              energy transformation — from consultation to monitoring —
              backed by a team of engineers with 15+ years of experience.
            </p>

            {/* Highlighted quote block */}
            <div className="border-l-4 border-amber-400 pl-5 py-1">
              <p className="text-slate-300 text-lg italic leading-relaxed">
                "Switching to Solar saved us $2,200 last year. The installation
                took one day and the app makes monitoring dead simple."
              </p>
              <p className="text-amber-400 text-sm font-semibold mt-3">
                — James R., Homeowner in Phoenix, AZ
              </p>
            </div>
          </motion.div>

          {/* ── Right column: benefit cards grid ───────────────────────── */}
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-white/5 hover:bg-white/8 border border-white/10 hover:border-amber-400/30 rounded-2xl p-6 transition-colors duration-300"
              >
                {/* Icon */}
                <div className="text-3xl mb-4">{benefit.icon}</div>

                {/* Title */}
                <h3 className="text-white font-semibold text-base mb-2">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
