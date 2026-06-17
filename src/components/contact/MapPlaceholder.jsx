import { motion } from "framer-motion";

/*
 * MapPlaceholder — a styled stand-in for a real Google/Mapbox embed.
 *
 * Why a placeholder?
 *   - Real map embeds need API keys (no backend in this project)
 *   - They add ~200KB of third-party JS to the page
 *   - This looks great and can be swapped for a real map in one line later
 *
 * Design:
 *   - Dark slate base with an amber grid pattern (simulates map tiles)
 *   - Animated pulsing location pin at center
 *   - Address label card overlay
 *
 * To replace with a real Google Maps embed:
 *   1. Get a Maps Embed API key from Google Cloud Console
 *   2. Replace this entire component with:
 *      <iframe
 *        src="https://www.google.com/maps/embed?pb=...&key=YOUR_KEY"
 *        width="100%" height="400" style={{ border: 0 }} allowFullScreen
 *      />
 */
function MapPlaceholder() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative w-full h-72 rounded-2xl overflow-hidden border border-white/10 bg-slate-800"
    >

      {/* Grid pattern simulating map tiles */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Diagonal road lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#94a3b8" strokeWidth="2" />
        <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="65%" y1="0" x2="65%" y2="100%" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="0" y1="30%" x2="100%" y2="70%" stroke="#94a3b8" strokeWidth="1" />
      </svg>

      {/* Soft amber ambient glow at center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />

      {/* Pulsing location pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">

        {/* Outer pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
          className="absolute w-12 h-12 rounded-full bg-amber-400/40"
        />

        {/* Pin dot */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-10 h-10 rounded-full bg-amber-400 border-4 border-slate-900 flex items-center justify-center text-lg shadow-lg"
          style={{ boxShadow: "0 0 20px rgba(245,158,11,0.6)" }}
        >
          📍
        </motion.div>

        {/* Pin shadow on the ground */}
        <motion.div
          animate={{ scaleX: [1, 0.6, 1], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-1.5 rounded-full bg-black/40 mt-1 blur-sm"
        />
      </div>

      {/* Address label card in the bottom-left */}
      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3">
        <p className="text-white text-sm font-semibold">Solar Headquarters</p>
        <p className="text-slate-400 text-xs mt-0.5">2450 N Central Ave, Phoenix, AZ 85004</p>
      </div>

      {/* "Open in Maps" button — top right */}
      <motion.a
        href="https://maps.google.com"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 rounded-xl px-3 py-2 text-slate-300 hover:text-amber-400 text-xs font-medium no-underline transition-colors duration-200 flex items-center gap-1.5"
      >
        🗺️ Open in Maps
      </motion.a>

    </motion.div>
  );
}

export default MapPlaceholder;
