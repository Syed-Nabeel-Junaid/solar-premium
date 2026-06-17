import { motion } from "framer-motion";

/*
 * Values — company values displayed as a 3-column card grid.
 *
 * Each card has a large decorative number (01, 02…) in the background
 * acting as a visual anchor — a typography-forward design pattern
 * used by companies like Linear and Vercel.
 */

const values = [
  {
    number: "01",
    icon: "🌱",
    title: "People First",
    description:
      "We treat every customer like a neighbor, not a transaction. Our installers clean up, our support team answers the phone, and our monitoring never sleeps.",
  },
  {
    number: "02",
    icon: "⚡",
    title: "Relentless Efficiency",
    description:
      "We obsess over every watt. From panel placement angles to inverter firmware, no detail is too small when it affects your return on investment.",
  },
  {
    number: "03",
    icon: "🔬",
    title: "Science-Driven",
    description:
      "Every product we recommend has been independently tested. We never sell technology we wouldn't install on our own homes.",
  },
  {
    number: "04",
    icon: "🤝",
    title: "Long-Term Partnership",
    description:
      "Our relationship doesn't end at installation. With 25-year warranties and lifetime monitoring support, we're your energy partner for decades.",
  },
  {
    number: "05",
    icon: "🌍",
    title: "Planet Responsibility",
    description:
      "We measure our success in carbon offset, not just revenue. Every quarter we publish our collective environmental impact — and hold ourselves to improving it.",
  },
  {
    number: "06",
    icon: "💡",
    title: "Radical Transparency",
    description:
      "No hidden fees. No bait-and-switch pricing. Every quote is itemized, every contract is plain English, and every customer knows exactly what they're getting.",
  },
];

// Stagger animation variants
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Values() {
  return (
    <section className="bg-slate-900 py-28 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          What Drives Us
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-5"
        >
          Our Values
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-slate-400 text-lg max-w-xl mx-auto mb-16 leading-relaxed"
        >
          Six principles that guide every decision we make — from
          engineering choices to customer conversations.
        </motion.p>

        {/* 3-column grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.2 }}
              className="group relative bg-white/5 hover:bg-white/8 border border-white/10 hover:border-amber-400/25 rounded-2xl p-7 overflow-hidden transition-colors duration-300"
            >
              {/* Large decorative number in background */}
              <span className="absolute -top-3 -right-2 text-8xl font-extrabold text-white/[0.04] group-hover:text-white/[0.07] select-none transition-colors duration-300 leading-none">
                {value.number}
              </span>

              {/* Icon */}
              <div className="text-3xl mb-4 relative z-10">{value.icon}</div>

              {/* Title */}
              <h3 className="text-white font-semibold text-lg mb-3 relative z-10">
                {value.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Values;
