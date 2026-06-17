import { useRef, useEffect } from "react";

/*
 * ParticleField — canvas-based ambient floating particle system.
 *
 * Why canvas instead of CSS/Framer Motion divs?
 *   50+ animated divs would each trigger style recalculations.
 *   A single <canvas> element draws everything in one GPU call.
 *   Canvas is the right tool when you have many simple moving objects.
 *
 * React concepts:
 *   useRef   — gets a reference to the <canvas> DOM element.
 *              We need the raw DOM node to call canvas API methods on it.
 *   useEffect — runs the animation loop after the component mounts.
 *              The cleanup function (return () => {...}) cancels the
 *              animation frame and removes the resize listener when
 *              the component unmounts.
 *
 * Canvas 2D API concepts:
 *   ctx.clearRect()  — wipes the canvas each frame (before redrawing)
 *   ctx.beginPath()  — starts a new drawing path
 *   ctx.arc()        — draws a circle (x, y, radius, startAngle, endAngle)
 *   ctx.fillStyle    — sets the fill color (supports rgba for transparency)
 *   ctx.fill()       — fills the current path with fillStyle
 *   requestAnimationFrame — asks the browser to call our draw function
 *                           before its next repaint (~60 times/second)
 *
 * Props:
 *   count   (number)  — how many particles (default: 40)
 *   color   (string)  — particle color (default: amber)
 *   opacity (number)  — max particle opacity (default: 0.5)
 */
function ParticleField({ count = 40, color = "245, 158, 11", opacity = 0.5 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Make canvas fill its container
    function resize() {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // Generate particle objects with random starting properties
    const particles = Array.from({ length: count }, () => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      radius:  Math.random() * 1.5 + 0.5,    // 0.5px → 2px
      speedX:  (Math.random() - 0.5) * 0.4,  // drift left or right
      speedY:  -(Math.random() * 0.4 + 0.1), // always float UP (negative Y)
      alpha:   Math.random() * opacity,       // random starting opacity
      // Each particle fades in/out at its own rate
      fadeSpeed: Math.random() * 0.005 + 0.002,
      // fadeDirection: 1 = fading in, -1 = fading out
      fadeDirection: Math.random() > 0.5 ? 1 : -1,
    }));

    function draw() {
      // Clear the entire canvas each frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Update opacity (twinkle effect)
        p.alpha += p.fadeSpeed * p.fadeDirection;
        if (p.alpha >= opacity) { p.alpha = opacity; p.fadeDirection = -1; }
        if (p.alpha <= 0)       { p.alpha = 0;       p.fadeDirection =  1; }

        // Reset particle to bottom when it floats off the top
        if (p.y < -5) {
          p.y = canvas.height + 5;
          p.x = Math.random() * canvas.width;
        }

        // Draw a single dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
        ctx.fill();
      });

      // Schedule the next frame
      animationFrameId = requestAnimationFrame(draw);
    }

    draw(); // start the loop

    // Cleanup: cancel animation + remove resize listener on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [count, color, opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default ParticleField;
