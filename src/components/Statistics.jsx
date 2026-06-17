import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ParticleField from "./ParticleField";

/*
 * Statistics — animated number counter section.
 *
 * React concepts demonstrated:
 *   useRef    — gets a reference to the DOM element so we can observe it
 *   useState  — tracks whether the counter has started animating
 *   useEffect — runs side effects (setting up the IntersectionObserver)
 *
 * IntersectionObserver is a browser API that fires a callback when
 * an element enters or leaves the viewport. We use it so the counter
 * animation only starts when the user actually scrolls to this section.
 */

const stats = [
  { value: 50000, suffix: "+", label: "Homes Powered",    icon: "🏠" },
  { value: 99.9,  suffix: "%", label: "System Efficiency", icon: "⚡" },
  { value: 24,    suffix: "/7", label: "Live Monitoring",  icon: "📡" },
  { value: 15,    suffix: "+", label: "Years Experience",  icon: "🏆" },
];

/*
 * StatCounter — single animated number.
 * Counts from 0 up to `target` over `duration` milliseconds.
 */
function StatCounter({ target, suffix, label, icon, delay = 0 }) {
  const [count, setCount]       = useState(0);
  const [started, setStarted]   = useState(false);
  const ref                     = useRef(null);

  // Step 1: watch for the element to enter the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true); // only trigger once
        }
      },
      { threshold: 0.3 } // fire when 30% of element is visible
    );

    if (ref.current) observer.observe(ref.current);

    // Cleanup: stop observing when component unmounts
    return () => observer.disconnect();
  }, [started]);

  // Step 2: once started, run the counting animation
  useEffect(() => {
    if (!started) return;

    const duration  = 2000; // 2 seconds total
    const steps     = 60;   // 60 frames
    const increment = target / steps;
    let current     = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        // toFixed(1) handles decimals like 99.9
        setCount(parseFloat(current.toFixed(1)));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center text-center"
    >
      {/* Icon */}
      <div className="text-3xl mb-3">{icon}</div>

      {/* Animated number */}
      <div className="text-5xl md:text-6xl font-extrabold text-white mb-2">
        {/* Format large numbers with commas e.g. 50,000 */}
        {target >= 1000
          ? count.toLocaleString("en-US", { maximumFractionDigits: 0 })
          : count}
        <span className="text-amber-400">{suffix}</span>
      </div>

      {/* Label */}
      <div className="text-slate-400 text-base font-medium">{label}</div>
    </motion.div>
  );
}

function Statistics() {
  return (
    <section className="relative py-24 px-5 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      {/* Canvas particle field — floats upward behind the numbers */}
      <ParticleField count={30} color="245, 158, 11" opacity={0.35} />

      {/* Ambient glow behind the numbers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Section heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          By The Numbers
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-16"
        >
          Trusted by Thousands
        </motion.h2>

        {/* Stats grid — 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
          {stats.map((stat, i) => (
            <StatCounter
              key={i}
              target={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              delay={i * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Statistics;
