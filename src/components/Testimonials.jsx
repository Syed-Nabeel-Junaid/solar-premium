import { motion } from "framer-motion";

/*
 * Testimonials — customer review cards in a 3-column grid.
 *
 * Concepts demonstrated:
 *   - Array.map() to render a list of components from data
 *   - Passing multiple props to a child component
 *   - Building star ratings with Array.from()
 */

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Homeowner, Austin TX",
    avatar: "SM",
    rating: 5,
    text: "From the first consultation to flipping the switch, the Solar team was exceptional. Our electricity bill dropped by 85% in the first month.",
  },
  {
    name: "David Chen",
    role: "Business Owner, San Diego CA",
    avatar: "DC",
    rating: 5,
    text: "We installed a commercial system across our warehouse roof. ROI projections were accurate and the monitoring dashboard is genuinely impressive.",
  },
  {
    name: "Maria Garcia",
    role: "Homeowner, Miami FL",
    avatar: "MG",
    rating: 5,
    text: "The battery backup has been a game-changer during storm season. Zero power outages since installation. Worth every penny.",
  },
  {
    name: "Tom Bradley",
    role: "Architect, Portland OR",
    avatar: "TB",
    rating: 5,
    text: "I recommend Solar to all my clients now. The design team worked with us to make the panels blend into the aesthetic of the building.",
  },
  {
    name: "Aisha Patel",
    role: "Homeowner, Phoenix AZ",
    avatar: "AP",
    rating: 5,
    text: "Installation was completed in 6 hours. The app gives real-time data on exactly how much I'm generating and consuming. Love it.",
  },
  {
    name: "James Robertson",
    role: "Farmer, Colorado",
    avatar: "JR",
    rating: 5,
    text: "Powering an entire farm operation off-grid seemed impossible. Solar made it happen. Our diesel costs are down $4,000/month.",
  },
];

/*
 * StarRating — renders N filled stars.
 * Array.from({ length: n }) creates an array of n items — a clean
 * trick to repeat JSX without tracking an index variable.
 */
function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  );
}

/*
 * TestimonialCard — individual review card.
 */
function TestimonialCard({ name, role, avatar, rating, text }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 h-full"
    >
      {/* Stars */}
      <StarRating count={rating} />

      {/* Review text */}
      <p className="text-slate-300 text-sm leading-relaxed flex-1">
        "{text}"
      </p>

      {/* Author row */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/10">
        {/* Avatar circle with initials */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {avatar}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{name}</p>
          <p className="text-slate-500 text-xs">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Stagger container — cards cascade in from below
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Testimonials() {
  return (
    <section className="bg-slate-900 py-28 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Customer Stories
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-5"
        >
          What Our Customers Say
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-slate-400 max-w-xl mx-auto mb-16 text-lg leading-relaxed"
        >
          Real stories from real customers across the country.
        </motion.p>

        {/* 3-column card grid with stagger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={cardVariants} className="flex">
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Testimonials;
