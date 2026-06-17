import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/*
 * FloatingSun — a glowing, pulsing sun sphere in the 3D scene.
 *
 * Three.js concepts:
 *   mesh         — a 3D object = geometry (shape) + material (surface)
 *   sphereGeometry — creates a UV sphere. Args: (radius, widthSegs, heightSegs)
 *                    More segments = smoother sphere, more GPU cost.
 *   meshStandardMaterial — PBR material that responds to lights.
 *                    emissive = color it glows even without direct light.
 *
 * React Three Fiber concepts:
 *   useRef        — get a direct reference to the Three.js mesh object
 *   useFrame      — runs every animation frame (like requestAnimationFrame)
 *                   `state.clock.elapsedTime` gives seconds since scene start
 *   <mesh>        — renders a THREE.Mesh
 *   <sphereGeometry args={[r, w, h]} /> — shorthand for new THREE.SphereGeometry(r,w,h)
 */
function FloatingSun() {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.elapsedTime;

    // Gentle float: sine wave on Y axis, offset by 1.5 units above center
    meshRef.current.position.y = 1.5 + Math.sin(t * 0.8) * 0.3;

    // Slow self-rotation
    meshRef.current.rotation.y = t * 0.2;

    // Pulse the emissive intensity — gives a "breathing glow" effect
    meshRef.current.material.emissiveIntensity = 0.8 + Math.sin(t * 1.5) * 0.3;
  });

  return (
    <mesh ref={meshRef} position={[2.5, 1.5, 0]}>
      {/*
       * Sphere: radius=0.55, 32 width segments, 32 height segments.
       * 32 segs gives a smooth look without too much geometry.
       */}
      <sphereGeometry args={[0.55, 32, 32]} />

      {/*
       * MeshStandardMaterial responds to scene lighting (physically based).
       * color       — base surface color when lit
       * emissive    — color emitted regardless of light (the glow)
       * emissiveIntensity — how bright the glow is (animated above)
       * roughness   — 0 = mirror, 1 = matte
       */}
      <meshStandardMaterial
        color="#fcd34d"
        emissive="#f59e0b"
        emissiveIntensity={0.8}
        roughness={0.2}
        metalness={0.1}
      />
    </mesh>
  );
}

export default FloatingSun;
