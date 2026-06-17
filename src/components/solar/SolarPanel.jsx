import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/*
 * SolarPanel — a 3D solar panel built from basic Three.js geometries.
 *
 * The panel is made of two meshes:
 *   1. Frame  — a flat box (the silver/dark border)
 *   2. Cells  — a slightly smaller, thinner box on top (the blue PV cells)
 *
 * We group them inside a <group> so both move/rotate together.
 *
 * Animation:
 *   - Slow Y-axis rotation (spins horizontally)
 *   - Gentle tilt oscillation on X axis (tilts toward/away from viewer)
 *   - Subtle float on Y axis (bobs up and down)
 */
function SolarPanel() {
  // ref on the <group> lets us animate both meshes together
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;

    // Rotate slowly around Y axis — one full spin every ~25 seconds
    groupRef.current.rotation.y = t * 0.25;

    // Tilt: oscillate between -15° and +15° on X axis
    // Math.sin returns -1 to 1; multiply by 0.25 rad ≈ 15°
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;

    // Float: gentle up/down movement
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.15;
  });

  return (
    /*
     * <group> is Three.js's Object3D container — like a div.
     * position={[-1.5, 0, 0]} moves the whole group left of center.
     * rotation={[0.4, 0, 0]} gives an initial tilt toward the viewer.
     */
    <group ref={groupRef} position={[-1.5, 0, 0]} rotation={[0.4, 0, 0]}>

      {/* 1. Panel frame — dark metallic border */}
      <mesh castShadow>
        {/*
         * boxGeometry args: [width, height, depth]
         * The panel is wide and tall but very thin (0.08 units deep).
         */}
        <boxGeometry args={[3, 1.8, 0.08]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* 2. Solar cell surface — sits on top of the frame */}
      <mesh position={[0, 0, 0.045]} castShadow>
        <boxGeometry args={[2.8, 1.6, 0.02]} />
        <meshStandardMaterial
          color="#0f3460"
          metalness={0.4}
          roughness={0.2}
          /*
           * emissive gives the cells a subtle inner blue glow,
           * making them look like active photovoltaic cells.
           */
          emissive="#1a56a0"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* 3. Cell grid lines — thin horizontal dividers */}
      {[-0.55, 0, 0.55].map((y, i) => (
        <mesh key={`h-${i}`} position={[0, y, 0.06]}>
          <boxGeometry args={[2.75, 0.02, 0.005]} />
          <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* 4. Cell grid lines — thin vertical dividers */}
      {[-0.9, -0.3, 0.3, 0.9].map((x, i) => (
        <mesh key={`v-${i}`} position={[x, 0, 0.06]}>
          <boxGeometry args={[0.02, 1.55, 0.005]} />
          <meshStandardMaterial color="#2563eb" emissive="#3b82f6" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* 5. Mounting pole */}
      <mesh position={[0, -1.15, -0.1]}>
        <boxGeometry args={[0.12, 0.7, 0.12]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>

    </group>
  );
}

export default SolarPanel;
