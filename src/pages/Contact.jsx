import { motion } from "framer-motion";
import PageTransition  from "../components/PageTransition";
import ContactHero     from "../components/contact/ContactHero";
import ContactForm     from "../components/contact/ContactForm";
import ContactInfo     from "../components/contact/ContactInfo";
import MapPlaceholder  from "../components/contact/MapPlaceholder";

function Contact() {
  return (
    <PageTransition>
      <main id="main-content" className="bg-slate-950 min-h-screen">

        <ContactHero />

        <section className="py-16 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 mb-10">
              <ContactForm />
              <ContactInfo />
            </div>
            <MapPlaceholder />
          </div>
        </section>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/5 py-10 px-5"
        >
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-amber-400">🔒</span>
              Your data is never sold or shared
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400">⚡</span>
              Response within 24 hours
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400">✅</span>
              No commitment required
            </div>
          </div>
        </motion.div>

      </main>
    </PageTransition>
  );
}

export default Contact;
