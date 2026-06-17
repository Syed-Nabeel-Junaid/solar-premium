import { motion } from "framer-motion";

/*
 * PageTransition — wraps each page with an enter/exit animation.
 *
 * How page transitions work in React Router + Framer Motion:
 *
 *   1. In App.jsx, we pass `location` + `key={location.pathname}` to <Routes>.
 *      When the route changes, the `key` changes, which tells React to
 *      UNMOUNT the old page and MOUNT the new one.
 *
 *   2. `<AnimatePresence mode="wait">` in App.jsx watches for children
 *      being mounted/unmounted. "wait" means: play the EXIT animation
 *      of the old page fully before starting the ENTER animation of the new one.
 *
 *   3. Each page wraps itself in <PageTransition>.
 *      The motion.div here defines three states:
 *        initial — where the page starts (before it's visible)
 *        animate — where the page ends up (fully visible)
 *        exit    — where the page goes when navigating away
 *
 * The result: a smooth fade+slide between every route.
 */

// Animation variants — defined as an object for clarity.
// Framer Motion will interpolate between these states.
const variants = {
  initial: {
    opacity: 0,
    y: 18,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.25, 0.46, 0.45, 0.94], // custom cubic bezier — feels premium
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.25,
      ease: "easeIn",
    },
  },
};

function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
