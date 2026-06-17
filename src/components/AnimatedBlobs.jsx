import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useMousePosition from "../hooks/useMousePosition";

/*
 * AnimatedBlobs — background gradient blobs that float AND follow the mouse.
 *
 * Phase 7 upgrade — mouse parallax via MotionValues.
 *
 * New Framer Motion concepts:
 *
 *   useMotionValue(initial)
 *     Creates a MotionValue — a special value that can be read by
 *     motion elements WITHOUT causing a React re-render.
 *     This is crucial for performance: mouse moves fire 60+ times/sec.
 *     If each move triggered setState → re-render, it would be jittery.
 *     MotionValues bypass React and update the DOM directly on the
 *     animation thread — silky smooth.
 *
 *   useSpring(motionValue, config)
 *     Wraps a MotionValue with spring physics.
 *     When we set() the raw value, the spring smoothly chases it.
 *     stiffness — how fast it accelerates toward the target
 *     damping   — how much it slows down (prevents overshoot oscillation)
 *
 *   useEffect + motionValue.set()
 *     We watch `mouse.x` and `mouse.y` with useEffect.
 *     When the mouse moves, we call rawX.set(mouse.x * strength).
 *     The spring then animates toward that new value.
 *
 * Each blob has a different `strength` multiplier — this creates
 * DEPTH: blobs that move more feel "closer", blobs that move less feel "far".
 * This is the parallax effect.
 */
function AnimatedBlob({ config }) {
  const { x: mouseX, y: mouseY } = useMousePosition();

  // Raw motion values — updated directly from mouse position
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring-smoothed versions — these are what we actually render with
  const springX = useSpring(rawX, { stiffness: 40, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 40, damping: 20 });

  // Update the raw values whenever the mouse moves
  useEffect(() => {
    rawX.set(mouseX * config.strength);
    rawY.set(mouseY * config.strength);
  }, [mouseX, mouseY, config.strength, rawX, rawY]);

  return (
    <motion.div
      // Float animation — runs independently of mouse tracking
      animate={config.floatAnim}
      transition={config.floatTransition}
      // x/y from spring — these are the mouse-tracking offsets
      style={{
        x: springX,
        y: springY,
        position: "absolute",
        top:      config.top,
        left:     config.left,
        right:    config.right,
        bottom:   config.bottom,
        width:    config.size,
        height:   config.size,
        borderRadius: "50%",
        background:   config.color,
        filter:       `blur(${config.blur})`,
        opacity:      config.opacity,
        pointerEvents: "none",
      }}
    />
  );
}

/*
 * Blob configuration array.
 * strength  — how many pixels the blob moves per unit of mouse position.
 *             Higher = closer (more parallax). Lower = farther (less movement).
 */
const blobs = [
  {
    color:   "#3b82f6",
    size:    "320px",
    blur:    "100px",
    opacity: 0.3,
    top:     "-80px",
    left:    "-80px",
    strength: 60, // moves most = feels closest
    floatAnim: { x: [0, 80, 0], y: [0, -40, 0] },
    floatTransition: { duration: 15, repeat: Infinity, ease: "easeInOut" },
  },
  {
    color:   "#8b5cf6",
    size:    "380px",
    blur:    "120px",
    opacity: 0.25,
    bottom:  "-80px",
    right:   "-80px",
    strength: 40, // moves medium = middle depth
    floatAnim: { x: [0, -60, 0], y: [0, 60, 0] },
    floatTransition: { duration: 18, repeat: Infinity, ease: "easeInOut" },
  },
  {
    color:   "#f59e0b",
    size:    "260px",
    blur:    "100px",
    opacity: 0.15,
    top:     "50%",
    left:    "50%",
    strength: 20, // moves least = feels furthest away
    floatAnim: { scale: [1, 1.2, 1] },
    floatTransition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
  },
];

function AnimatedBlobs() {
  return (
    <>
      {blobs.map((config, i) => (
        <AnimatedBlob key={i} config={config} />
      ))}
    </>
  );
}

export default AnimatedBlobs;
