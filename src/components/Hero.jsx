import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import AnimatedBlobs from "./AnimatedBlobs";
import useMousePosition from "../hooks/useMousePosition";

/*
 * Hero — premium full-viewport landing section with mouse-parallax depth.
 *
 * Phase 7 additions:
 *
 *   useTransform(motionValue, inputRange, outputRange)
 *     Maps one MotionValue range to another.
 *     Example: mouse.x goes -0.5 → +0.5
 *              we transform that to -12px → +12px for the headline
 *     This is how we turn raw mouse data into a CSS translate offset.
 *
 *   The content and the dot-grid background move at different speeds.
 *   This layered movement creates the PARALLAX ILLUSION of depth:
 *     - Background grid: moves 20px (fastest — feels closest)
 *     - Headline text: moves 12px (medium)
 *     - Subtitle + buttons: moves 6px (slowest — feels furthest)
 */
function Hero() {
  const mouse = useMousePosition();

  // Raw MotionValues updated from mouse position
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring-smooth them so movement feels elastic, not rigid
  const springX = useSpring(rawX, { stiffness: 50, damping: 25 });
  const springY = useSpring(rawY, { stiffness: 50, damping: 25 });

  useEffect(() => {
    rawX.set(mouse.x);
    rawY.set(mouse.y);
  }, [mouse.x, mouse.y, rawX, rawY]);

  // useTransform: map mouse range [-0.5, 0.5] to pixel offsets
  // Each layer gets a different multiplier → different depths
  const gridX  = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const gridY  = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  const headX  = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const headY  = useTransform(springY, [-0.5, 0.5], [-8,   8]);
  const subX   = useTransform(springX, [-0.5, 0.5], [-6,   6]);
  const subY   = useTransform(springY, [-0.5, 0.5], [-4,   4]);

  const trustItems = [
    { icon: "✅", text: "No upfront cost" },
    { icon: "⭐", text: "4.9/5 from 2,400+ customers" },
    { icon: "🔒", text: "25-year warranty" },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col justify-center items-center text-center px-5 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      {/* Animated blobs — already have mouse parallax inside AnimatedBlobs */}
      <AnimatedBlobs />

      {/*
       * Dot-grid background layer — moves on mouse at full strength.
       * Giving it its own motion.div (separate from content) means
       * it can move independently — creating a sense of depth vs. the text.
       */}
      <motion.div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          x: gridX,
          y: gridY,
          backgroundImage: "radial-gradient(circle, #ffffff22 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Announcement badge — no parallax, stays fixed for readability */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300 text-sm font-medium"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          New: Smart Grid Integration is live
        </motion.div>

        {/* Headline — moves with medium parallax depth */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{
            x: headX,
            y: headY,
            fontSize: "clamp(2.8rem, 7vw, 5rem)",
            background: "linear-gradient(135deg, #ffffff 0%, #fcd34d 50%, #f59e0b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          className="font-extrabold max-w-5xl mb-6 leading-tight"
        >
          Powering the Future<br />with Solar Energy
        </motion.h1>

        {/* Subtitle + buttons — moves with least parallax (furthest layer) */}
        <motion.div
          style={{ x: subX, y: subY }}
          className="flex flex-col items-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-2xl text-lg md:text-xl leading-relaxed text-slate-300 mb-10"
          >
            Smart, sustainable, and innovative solar solutions for homes and
            businesses — cutting energy bills by up to{" "}
            <span className="text-amber-400 font-semibold">90%</span>.
          </motion.p>

          {/* Dual CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245,158,11,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl text-base font-bold text-white bg-amber-500 hover:bg-amber-400 border-none cursor-pointer transition-colors duration-200"
            >
              Get Started Free →
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer transition-colors duration-200 backdrop-blur-sm"
            >
              ▶ Watch Demo
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 items-center"
          >
            {trustItems.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 text-2xl"
      >
        ↓
      </motion.div>

    </div>
  );
}

export default Hero;
