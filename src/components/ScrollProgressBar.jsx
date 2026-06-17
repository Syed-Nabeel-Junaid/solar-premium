import { useScroll, useSpring, motion } from "framer-motion";

/*
 * ScrollProgressBar — a thin amber line at the very top of the page
 * that grows from left to right as the user scrolls down.
 *
 * Framer Motion concepts:
 *
 *   useScroll()
 *     Returns `scrollYProgress` — a MotionValue that updates every frame
 *     as the page scrolls. Value range: 0 (top) to 1 (bottom).
 *     MotionValues are special — they DON'T trigger a React re-render
 *     on change. Framer Motion reads them directly on the animation thread,
 *     which is why scroll animations are silky smooth.
 *
 *   useSpring(motionValue, config)
 *     Wraps a MotionValue with a spring physics simulation.
 *     Without this, the bar would jump instantly to match the scroll.
 *     With this, it lags slightly behind and "springs" into position —
 *     a much more premium feel.
 *
 *   scaleX on a motion.div
 *     We set transformOrigin: "left" so the div scales from 0 → 1
 *     growing from the left edge. Combined with width: 100%, this
 *     creates the progress bar effect.
 */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  // Add spring physics so the bar has a slight elastic lag
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: "left",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: "linear-gradient(90deg, #f59e0b, #fcd34d, #f59e0b)",
        zIndex: 9999, // sits above everything including Navbar
        boxShadow: "0 0 10px rgba(245, 158, 11, 0.6)",
      }}
    />
  );
}

export default ScrollProgressBar;
