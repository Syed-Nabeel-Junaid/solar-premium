import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
 * FAQ — accordion component with expand/collapse animation.
 *
 * React concepts demonstrated:
 *   useState   — tracks which accordion item is currently open
 *
 * The key pattern here is "controlled open state":
 *   - `openIndex` stores the index of the open item (or null if none)
 *   - Clicking an item sets openIndex to that item's index
 *   - Clicking it again sets openIndex back to null (closes it)
 *   - This ensures only ONE item is open at a time
 *
 * Framer Motion:
 *   AnimatePresence — required to animate elements on removal from DOM
 *   initial/animate/exit on the answer div — smooth height + fade transition
 */

const faqs = [
  {
    question: "How much does a residential solar system cost?",
    answer:
      "The average residential system ranges from $15,000–$30,000 before incentives. After the 30% federal tax credit and available state rebates, most homeowners pay $10,000–$20,000. We offer $0-down financing so you start saving immediately with no upfront cost.",
  },
  {
    question: "How long does installation take?",
    answer:
      "The physical installation typically takes 1–3 days depending on system size. Permitting and utility approval adds 2–8 weeks depending on your location. From signing to flipping the switch, expect 6–10 weeks on average.",
  },
  {
    question: "What happens on cloudy days or at night?",
    answer:
      "Solar panels still generate power on cloudy days — typically 10–25% of their rated output. At night, you draw from your battery storage system or the grid. With our battery package, most homes can run 12–18 hours on stored energy alone.",
  },
  {
    question: "Will solar panels increase my home's value?",
    answer:
      "Yes. Studies by the Lawrence Berkeley National Laboratory show solar adds an average of $4 per watt to home resale value — meaning a 6kW system adds roughly $24,000. Buyers pay more for homes with low utility costs.",
  },
  {
    question: "What maintenance is required?",
    answer:
      "Very little. Solar panels have no moving parts. We recommend a gentle rinse 2–4 times per year to remove dust and debris. Our monitoring system alerts us automatically if any panel underperforms, and all labor is covered under warranty.",
  },
  {
    question: "Do you offer warranties?",
    answer:
      "Yes. Panels come with a 25-year performance warranty guaranteeing at least 80% output. Inverters carry a 10–12 year warranty. Our workmanship warranty covers installation for 10 years. Battery systems include a 10-year capacity warranty.",
  },
];

/*
 * FAQItem — single accordion row.
 * isOpen and onToggle come from the parent — this is "lifting state up",
 * a fundamental React pattern.
 */
function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden">

      {/* Question button — clicking toggles open state in parent */}
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center px-6 py-5 text-left bg-white/5 hover:bg-white/10 transition-colors duration-200 cursor-pointer border-none"
      >
        <span className="text-white font-medium text-base pr-4">{question}</span>

        {/* Animated chevron — rotates 180° when open */}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-amber-400 text-xl flex-shrink-0"
        >
          ↓
        </motion.span>
      </button>

      {/*
       * AnimatePresence watches for children being added/removed.
       * When isOpen becomes false, the child is removed — but
       * AnimatePresence lets it play its exit animation first.
       */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }} // prevents content from showing outside during animation
          >
            <div className="px-6 py-5 bg-white/3 border-t border-white/10">
              <p className="text-slate-400 text-sm leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function FAQ() {
  // null means no item is open; a number means that index is open
  const [openIndex, setOpenIndex] = useState(null);

  /*
   * handleToggle — if user clicks the already-open item, close it.
   * Otherwise, open the clicked item (which auto-closes the previous one).
   */
  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-950 py-28 px-5">
      <div className="max-w-3xl mx-auto">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Got Questions?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-5"
        >
          Frequently Asked
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-slate-400 mb-14 text-lg leading-relaxed"
        >
          Everything you need to know before going solar.
        </motion.p>

        {/* Accordion list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col gap-3"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default FAQ;
