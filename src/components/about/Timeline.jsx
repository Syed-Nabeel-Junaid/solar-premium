import { motion } from "framer-motion";

/*
 * Timeline — vertical milestone list with a connecting line.
 *
 * Layout pattern: alternating left/right on desktop, left-aligned on mobile.
 *
 * The "connecting line" is a single vertical div that runs down the center.
 * Each milestone dot is absolutely positioned ON that line.
 *
 * Animation:
 *   Each milestone slides in from its respective side (left or right)
 *   as it enters the viewport. The `isLeft` flag determines direction.
 */

const milestones = [
  {
    year: "2009",
    title: "Founded in Phoenix",
    description:
      "Two engineers start Solar in a garage with $80K in savings and a mission to make solar power accessible to every household.",
    icon: "🏠",
  },
  {
    year: "2011",
    title: "First 1,000 Installations",
    description:
      "Reached 1,000 residential installations across Arizona. Customer satisfaction score: 4.9/5. Zero warranty claims in year one.",
    icon: "🎉",
  },
  {
    year: "2013",
    title: "SmartGrid Software v1",
    description:
      "Launched our proprietary real-time energy monitoring platform. Customers can now see live watt-by-watt production on their phones.",
    icon: "📱",
  },
  {
    year: "2015",
    title: "Expanded to 5 States",
    description:
      "Opened regional offices in California, Texas, Colorado and Nevada. Raised Series A funding of $12M to accelerate growth.",
    icon: "🗺️",
  },
  {
    year: "2018",
    title: "Battery Storage Launch",
    description:
      "Introduced our PowerVault battery product — whole-home backup power integrated with solar. First 500 units sold in 72 hours.",
    icon: "🔋",
  },
  {
    year: "2021",
    title: "50,000 Homes Powered",
    description:
      "Hit the milestone of 50,000 active installations. Our collective customers offset over 200,000 tons of CO₂ per year.",
    icon: "🌍",
  },
  {
    year: "2024",
    title: "AI Energy Optimization",
    description:
      "Launched AI-powered load forecasting that learns household habits and automatically shifts energy usage to minimize grid costs.",
    icon: "🤖",
  },
];

function TimelineItem({ milestone, index }) {
  // Alternate left/right on desktop. On mobile everything is left-aligned.
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start md:items-center w-full">

      {/* ── Mobile layout: simple left-aligned card ─────────────────────
          Hidden on md+ screens where the alternating layout takes over */}
      <div className="flex md:hidden gap-4 w-full pl-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 flex-1"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{milestone.icon}</span>
            <span className="text-amber-400 font-bold text-sm">{milestone.year}</span>
          </div>
          <h3 className="text-white font-semibold text-base mb-2">{milestone.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
        </motion.div>
      </div>

      {/* ── Desktop alternating layout ───────────────────────────────────
          Two-column grid: card | dot | card. Empty side uses a spacer. */}
      <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-6 w-full items-center">

        {/* Left side — shows card on even index, empty on odd */}
        <div className="flex justify-end">
          {isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="bg-white/5 border border-white/10 hover:border-amber-400/30 rounded-2xl p-6 max-w-sm w-full transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{milestone.icon}</span>
                <span className="text-amber-400 font-bold">{milestone.year}</span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{milestone.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
            </motion.div>
          ) : (
            <div /> // spacer
          )}
        </div>

        {/* Center dot — sits on the vertical line */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          className="w-4 h-4 rounded-full bg-amber-400 border-4 border-slate-900 flex-shrink-0 relative z-10"
          style={{ boxShadow: "0 0 12px rgba(245,158,11,0.6)" }}
        />

        {/* Right side — shows card on odd index, empty on even */}
        <div className="flex justify-start">
          {!isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="bg-white/5 border border-white/10 hover:border-amber-400/30 rounded-2xl p-6 max-w-sm w-full transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{milestone.icon}</span>
                <span className="text-amber-400 font-bold">{milestone.year}</span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{milestone.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
            </motion.div>
          ) : (
            <div /> // spacer
          )}
        </div>

      </div>
    </div>
  );
}

function Timeline() {
  return (
    <section className="bg-slate-950 py-28 px-5">
      <div className="max-w-4xl mx-auto">

        {/* Section heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Our Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-20"
        >
          15 Years of Impact
        </motion.h2>

        {/* Timeline container — the vertical line is a pseudo-element via inline style */}
        <div className="relative">

          {/* Vertical connecting line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/30 to-transparent -translate-x-1/2" />

          {/* Mobile vertical line */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/30 to-transparent" />

          {/* Milestone items */}
          <div className="flex flex-col gap-10">
            {milestones.map((milestone, index) => (
              <TimelineItem key={index} milestone={milestone} index={index} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Timeline;
