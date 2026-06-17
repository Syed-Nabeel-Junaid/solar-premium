import { Suspense, lazy } from "react";
import { motion } from "framer-motion";

/*
 * lazy() — React's built-in code splitting.
 *
 * Instead of:  import SolarScene from "./SolarScene"  (always loaded)
 * We use:      const SolarScene = lazy(() => import("./SolarScene"))
 *
 * This tells Vite to split SolarScene (and Three.js) into a SEPARATE
 * JavaScript chunk that only downloads when this component renders.
 * Result: the initial page load is ~1MB lighter. Three.js only loads
 * when the user scrolls near the 3D section.
 *
 * Suspense is required as the pair to lazy() — it shows the fallback
 * UI while the chunk is being fetched and parsed.
 */
const SolarScene = lazy(() => import("./SolarScene"));

const specs = [
  { label: "Panel Efficiency", value: "22.8%" },
  { label: "Annual Output",    value: "8,400 kWh" },
  { label: "Lifespan",        value: "30+ years" },
  { label: "Warranty",        value: "25 years" },
];

function SolarExperience() {
  return (
    <section className="bg-slate-950 py-28 px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Interactive 3D
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-16"
        >
          See It in Action
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: text ──────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold text-white mb-5 leading-snug">
              Next-Generation
              <br />
              <span className="text-amber-400">Solar Technology</span>
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Our monocrystalline silicon panels convert more sunlight into
              electricity than any competitor at this price point. Drag the
              model to explore the build quality from any angle.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {specs.map((spec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <p className="text-slate-500 text-xs mb-1">{spec.label}</p>
                  <p className="text-white font-bold text-lg">{spec.value}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-slate-500 text-sm">
              💡 <span className="text-slate-400">Drag to rotate</span> · Scroll the page normally
            </p>
          </motion.div>

          {/* ── Right: 3D canvas ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/*
             * bg-[#0f172a] matches the exact color set by <color attach="background">
             * in SolarScene.jsx. This means the fallback and the loaded scene
             * are the same color — zero visual jump on load.
             */}
            <div className="w-full h-[480px] rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] relative">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center bg-[#0f172a]">
                    <div className="flex flex-col items-center gap-3">
                      {/* Stars suggestion in the fallback — matches the scene */}
                      <div className="absolute inset-0 overflow-hidden opacity-30">
                        {Array.from({ length: 30 }).map((_, i) => (
                          <div
                            key={i}
                            className="absolute rounded-full bg-white"
                            style={{
                              width:  Math.random() * 2 + 1 + "px",
                              height: Math.random() * 2 + 1 + "px",
                              top:    Math.random() * 100 + "%",
                              left:   Math.random() * 100 + "%",
                              opacity: Math.random() * 0.8 + 0.2,
                            }}
                          />
                        ))}
                      </div>
                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <div className="w-10 h-10 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
                        <p className="text-slate-500 text-sm">Loading 3D scene…</p>
                      </div>
                    </div>
                  </div>
                }
              >
                <SolarScene />
              </Suspense>
            </div>

            {/* Decorative glow behind canvas */}
            <div className="absolute -inset-4 rounded-3xl bg-amber-500/5 blur-2xl -z-10 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default SolarExperience;
