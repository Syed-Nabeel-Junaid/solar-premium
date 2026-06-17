/*
 * Footer — simple footer bar.
 *
 * Key Tailwind classes:
 *   py-5 px-5       → padding top/bottom 20px, left/right 20px
 *   text-center     → centered text
 *   bg-slate-950    → very dark background (darker than sections above)
 *   text-slate-400  → muted gray text
 *   border-t        → top border
 *   border-white/10 → subtle white border matching Navbar style
 */
function Footer() {
  return (
    <footer className="py-5 px-5 text-center bg-slate-950 text-slate-400 border-t border-white/10">
      © 2025 Solar. All rights reserved.
    </footer>
  );
}

export default Footer;
