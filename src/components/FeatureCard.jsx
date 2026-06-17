import { motion } from "framer-motion";

/*
 * FeatureCard — glassmorphism card with hover lift effect.
 *
 * Phase 2 upgrade:
 *   - Icon has a colored circle background (amber glow)
 *   - Amber top-border line animates in on hover via inline style + whileHover
 *   - Card background brightens slightly on hover
 *
 * Props:
 *   icon        (string) — emoji e.g. "☀️"
 *   title       (string) — card heading
 *   description (string) — card body text
 */
function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-400/40 rounded-2xl p-7 text-left cursor-default transition-colors duration-300 h-full"
    >
      {/* Amber top accent line — visible on hover via group-hover */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon in a glowing circle */}
      <div className="w-14 h-14 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-2xl mb-5">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-slate-100 text-lg font-semibold mb-3 leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>

    </motion.div>
  );
}

export default FeatureCard;
