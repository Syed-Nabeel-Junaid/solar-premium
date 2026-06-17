import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import SolarPanel  from "./SolarPanel";
import FloatingSun from "./FloatingSun";

/*
 * SolarScene — Three.js canvas, fully self-contained, zero network requests.
 *
 * WHY we removed <Environment preset="city">:
 *   drei's Environment component fetches an HDR image file from a CDN at
 *   runtime. This caused:
 *     1. A white/blank canvas while the file was downloading
 *     2. A broken image icon if the fetch failed or was blocked
 *     3. An unpredictable delay before anything appeared
 *
 *   The fix is to set the scene background with <color attach="background">
 *   (zero network requests, instant) and compensate with richer manual
 *   lighting. Our panel already looks great lit by hand.
 *
 * <color attach="background" args={["#0f172a"]} />
 *   This is React Three Fiber's declarative way to set scene.background.
 *   `attach="background"` means: assign this value to scene.background
 *   `args={["#0f172a"]}` passes the color string to new THREE.Color()
 *   Result: the canvas is instantly dark slate — no flash, no blank box.
 */
function SolarScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      {/* ── Scene background (instant — no network request) ─────────────── */}
      {/*
       * Sets THREE.Scene.background to a solid color immediately.
       * This eliminates the white flash on load.
       */}
      <color attach="background" args={["#0f172a"]} />

      {/* ── Lighting ────────────────────────────────────────────────────── */}

      {/* Soft base fill — prevents pitch-black shadows */}
      <ambientLight intensity={0.6} />

      {/* Main sun light — warm, from top-right */}
      <directionalLight
        position={[5, 5, 3]}
        intensity={2.5}
        color="#fef3c7"
      />

      {/* Cool fill from the left — separates the dark side of the panel */}
      <directionalLight
        position={[-4, 2, -2]}
        intensity={0.8}
        color="#bfdbfe"
      />

      {/* Rim light from behind — gives depth and edge definition */}
      <directionalLight
        position={[0, -3, -5]}
        intensity={0.4}
        color="#6366f1"
      />

      {/* Point light near the sun sphere — local amber glow */}
      <pointLight
        position={[2.5, 1.5, 1]}
        intensity={3}
        color="#fcd34d"
        distance={7}
      />

      {/* ── Background stars ─────────────────────────────────────────────── */}
      {/*
       * Stars are generated procedurally (no file fetch).
       * They render instantly into the dark background.
       */}
      <Stars
        radius={80}
        depth={50}
        count={1500}
        factor={3}
        saturation={0}
        fade
      />

      {/* ── 3D Objects ──────────────────────────────────────────────────── */}
      <SolarPanel />
      <FloatingSun />

      {/* ── Controls ────────────────────────────────────────────────────── */}
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.5}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />

    </Canvas>
  );
}

export default SolarScene;
