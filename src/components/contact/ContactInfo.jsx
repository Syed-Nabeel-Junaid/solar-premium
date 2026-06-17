import { motion } from "framer-motion";

/*
 * ContactInfo — sidebar with contact details, office hours, and social links.
 *
 * Sits to the right of (or below on mobile) the contact form.
 * Divided into three groups:
 *   1. Direct contact cards (phone, email, address)
 *   2. Office hours table
 *   3. Social media links
 */

const contactDetails = [
  {
    icon: "📞",
    label: "Phone",
    value: "+1 (888) 765-4321",
    sub:   "Mon–Fri, 8am–6pm MST",
  },
  {
    icon: "📧",
    label: "Email",
    value: "hello@solar.com",
    sub:   "We reply within 4 hours",
  },
  {
    icon: "📍",
    label: "Headquarters",
    value: "2450 N Central Ave",
    sub:   "Phoenix, AZ 85004",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 am – 6:00 pm" },
  { day: "Saturday",        time: "9:00 am – 3:00 pm" },
  { day: "Sunday",          time: "Closed" },
];

const socials = [
  { icon: "𝕏",  label: "Twitter / X",  href: "#" },
  { icon: "in", label: "LinkedIn",      href: "#" },
  { icon: "f",  label: "Facebook",      href: "#" },
  { icon: "▶",  label: "YouTube",       href: "#" },
];

// Stagger variants for the contact detail cards
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="flex flex-col gap-6"
    >

      {/* ── Contact detail cards ──────────────────────────────────────── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-4"
      >
        {contactDetails.map((item, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-5 hover:border-amber-400/25 transition-colors duration-300"
          >
            {/* Icon circle */}
            <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-xl flex-shrink-0">
              {item.icon}
            </div>

            <div>
              <p className="text-slate-500 text-xs mb-0.5">{item.label}</p>
              <p className="text-white font-semibold text-sm">{item.value}</p>
              <p className="text-slate-500 text-xs mt-0.5">{item.sub}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Office hours ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white/5 border border-white/10 rounded-xl p-5"
      >
        <p className="text-white font-semibold text-sm mb-4">Office Hours</p>
        <div className="flex flex-col gap-2.5">
          {hours.map((h, i) => (
            <div key={i} className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">{h.day}</span>
              <span
                className={`text-sm font-medium ${
                  h.time === "Closed" ? "text-slate-600" : "text-amber-400"
                }`}
              >
                {h.time}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Social links ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase mb-3">
          Follow Us
        </p>
        <div className="flex gap-3">
          {socials.map((s, i) => (
            <motion.a
              key={i}
              href={s.href}
              aria-label={s.label}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 hover:bg-amber-400/10 flex items-center justify-center text-slate-400 hover:text-amber-400 text-sm font-bold no-underline transition-colors duration-200"
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>

    </motion.div>
  );
}

export default ContactInfo;
