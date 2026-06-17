import { motion } from "framer-motion";

/*
 * Mission — displays Mission and Vision side-by-side.
 *
 * Design pattern: "Icon + Title + Body" card pair.
 * The cards use the same glassmorphism style as FeatureCard but
 * with a larger text hierarchy — more editorial, less UI-component.
 *
 * Layout:
 *   2 columns on md+, stacked on mobile
 *   Left card  = Mission (what we do today)
 *   Right card = Vision  (where we're going)
 */

const cards = [
  {
    icon: "🎯",
    label: "Our Mission",
    heading: "Make Solar the Default",
    body: "We exist to accelerate the world's transition to renewable energy by removing every barrier between homeowners and clean power — cost, complexity, and uncertainty. We handle everything so you don't have to.",
    accent: "from-amber-400/20 to-orange-500/10",
    border: "border-amber-400/20",
  },
  {
    icon: "🔭",
    label: "Our Vision",
    heading: "A Net-Zero Future",
    body: "We envision a world where every rooftop generates clean energy, every home is energy-independent, and fossil fuels are a chapter in a history book. Solar is the fastest path there — we're building it one installation at a time.",
    accent: "from-blue-400/20 to-purple-500/10",
    border: "border-blue-400/20",
  },
];

function Mission() {
  return (
    <section className="bg-slate-950 py-24 px-5">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`relative rounded-2xl border ${card.border} p-8 overflow-hidden`}
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            {/* Card background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} pointer-events-none`} />

            <div className="relative z-10">
              {/* Icon */}
              <div className="text-4xl mb-5">{card.icon}</div>

              {/* Label */}
              <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">
                {card.label}
              </p>

              {/* Heading */}
              <h3 className="text-white text-2xl font-bold mb-4">
                {card.heading}
              </h3>

              {/* Body */}
              <p className="text-slate-400 leading-relaxed">
                {card.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Mission;
