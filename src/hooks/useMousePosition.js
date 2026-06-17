import { useState, useEffect } from "react";

/*
 * useMousePosition — custom React hook.
 *
 * A "custom hook" is just a regular JavaScript function whose name
 * starts with "use" and that calls other React hooks inside it.
 * This lets us extract and REUSE stateful logic across components.
 *
 * What it does:
 *   Tracks the mouse X/Y position as a percentage of the window size.
 *   Returns values between -0.5 and +0.5 (centered around 0).
 *   This normalized format makes it easy to use for parallax:
 *     multiply by any pixel amount to get an offset.
 *
 * Example:
 *   const { x, y } = useMousePosition();
 *   // Mouse at center → x: 0,   y: 0
 *   // Mouse at top-left → x: -0.5, y: -0.5
 *   // Mouse at bottom-right → x: 0.5,  y: 0.5
 *
 * Usage:
 *   import useMousePosition from "../hooks/useMousePosition";
 *   const { x, y } = useMousePosition();
 *   <div style={{ transform: `translate(${x * 30}px, ${y * 30}px)` }} />
 */
function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setPosition({
        // Normalize: subtract 0.5 so center of screen = (0, 0)
        x: e.clientX / window.innerWidth  - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    }

    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup: always remove event listeners when a component unmounts.
    // Without this, the listener would keep firing even after the component
    // is gone — causing memory leaks and potential bugs.
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []); // empty [] = run this effect only once (on mount)

  return position;
}

export default useMousePosition;
