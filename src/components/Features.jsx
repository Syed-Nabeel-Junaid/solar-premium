import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";

/*
 * Features — section with scroll-reveal animations.
 *
 * New in Phase 2:
 *   - whileInView: animates elements when they enter the viewport
 *   - viewport={{ once: true }}: animation only fires once, not every scroll
 *   - staggerChildren: in the container variant, each child animates
 *     slightly after the previous one — creates a cascade effect
 *
 * This is a key Framer Motion pattern worth understanding:
 *   VARIANTS let you define animation states as named objects,
 *   then pass them to parent + children so they coordinate timing.
 */

const features = [
  {
    icon: "☀️",
    title: "Solar Panels",
    description: "High-efficiency solar panels designed for homes and businesses.",
  },
  {
    icon: "🔋",
    title: "Energy Storage",
    description: "Reliable battery solutions to store and manage your energy.",
  },
  {
    icon: "🌍",
    title: "Sustainable Solutions",
    description: "Reduce carbon footprint and build a greener future.",
  },
  {
    icon: "📊",
    title: "Smart Monitoring",
    description: "Track and optimize your energy consumption in real time.",
  },
];

/*
 * containerVariants — applied to the grid wrapper.
 * When "visible", it staggers children by 0.15s each.
 */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/*
 * cardVariants — applied to each FeatureCard wrapper.
 * Slides up and fades in from below.
 */
const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Features() {
  return (
    <section className="bg-slate-900 py-28 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          What We Offer
        </motion.p>

        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-5"
        >
          Our Features
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-slate-400 max-w-2xl mx-auto mb-16 text-lg leading-relaxed"
        >
          Innovative solar technology built for efficiency,
          sustainability, and long-term savings.
        </motion.p>

        {/*
         * Grid wrapper uses containerVariants.
         * whileInView triggers when this element scrolls into view.
         * Each child FeatureCard receives cardVariants automatically
         * because Framer Motion propagates variant names down the tree.
         */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={cardVariants}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Features;
