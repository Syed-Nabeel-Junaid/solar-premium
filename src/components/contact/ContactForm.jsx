import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
 * ContactForm — validated contact form with success state.
 *
 * React concepts demonstrated (key learning for this phase):
 *
 *   1. CONTROLLED INPUTS
 *      Every input is "controlled" — its value comes from React state,
 *      not the DOM. The pattern is:
 *        value={formData.name}
 *        onChange={(e) => handleChange("name", e.target.value)}
 *      This gives us full control: we can validate, transform, or
 *      reset the value at any time.
 *
 *   2. OBJECT STATE
 *      Instead of one useState per field, we use a single object:
 *        const [formData, setFormData] = useState({ name:"", email:"", ... })
 *      handleChange uses the spread operator (...prev) to copy the old
 *      state and only update the one field that changed.
 *
 *   3. FORM VALIDATION
 *      validate() runs before submit. It returns an errors object where
 *      keys match field names. If errors is empty → form is valid.
 *
 *   4. FORM SUBMISSION STATE
 *      isSubmitting prevents double-clicks.
 *      isSuccess switches the UI to a thank-you screen.
 *      Both are simple boolean useState values.
 */

const SUBJECTS = [
  "Residential Solar Quote",
  "Commercial Solar Quote",
  "Battery Storage",
  "Existing System Support",
  "Partnership Inquiry",
  "Other",
];

// Initial empty form state — defined outside the component so we can
// reference it when resetting the form after submission.
const INITIAL_FORM = {
  name:    "",
  email:   "",
  phone:   "",
  subject: "",
  message: "",
};

/*
 * validate — pure function: takes formData, returns an errors object.
 * Empty object = no errors = form is valid.
 */
function validate(data) {
  const errors = {};

  if (!data.name.trim())
    errors.name = "Full name is required.";

  if (!data.email.trim())
    errors.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";

  if (data.phone && !/^[\d\s\-\+\(\)]{7,15}$/.test(data.phone))
    errors.phone = "Please enter a valid phone number.";

  if (!data.subject)
    errors.subject = "Please select a subject.";

  if (!data.message.trim())
    errors.message = "Message is required.";
  else if (data.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters.";

  return errors;
}

/*
 * InputField — reusable labeled input with inline error display.
 * Extracting this avoids repeating the label + input + error pattern 5×.
 */
function InputField({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-slate-300 text-sm font-medium">{label}</label>
      {children}
      {/* Animated error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-red-400 text-xs"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// Shared input class — applied to all text inputs and textarea.
// Ring color changes when there's a validation error.
const inputClass = (hasError) =>
  `w-full bg-white/5 border rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 outline-none transition-all duration-200 focus:bg-white/8 ${
    hasError
      ? "border-red-400/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/30"
      : "border-white/10 focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20"
  }`;

function ContactForm() {
  const [formData,     setFormData]     = useState(INITIAL_FORM);
  const [errors,       setErrors]       = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess,    setIsSuccess]    = useState(false);

  /*
   * handleChange — updates a single field in the formData object.
   * ...prev spreads all existing fields, then we override just `field`.
   * We also clear the error for that field as the user types.
   */
  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  }

  /*
   * handleSubmit — validates, then simulates an API call with setTimeout.
   * In Phase 6 there is no backend — setTimeout stands in for a real fetch().
   * In a real app you would replace the setTimeout with:
   *   await fetch("/api/contact", { method:"POST", body: JSON.stringify(formData) })
   */
  async function handleSubmit(e) {
    e.preventDefault(); // prevent the browser from reloading the page

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // stop here — don't submit if there are errors
    }

    setIsSubmitting(true);

    // Simulate network delay (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData(INITIAL_FORM); // reset fields
  }

  // ── Success screen ─────────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center flex flex-col items-center gap-5"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-4xl"
        >
          ✅
        </motion.div>

        <h3 className="text-white text-2xl font-bold">Message Sent!</h3>

        <p className="text-slate-400 leading-relaxed max-w-sm">
          Thanks for reaching out. A Solar advisor will contact you within
          <span className="text-amber-400 font-semibold"> 24 hours</span> with
          your personalized quote.
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsSuccess(false)}
          className="mt-2 px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-medium cursor-pointer transition-colors duration-200"
        >
          Send Another Message
        </motion.button>
      </motion.div>
    );
  }

  // ── Form ───────────────────────────────────────────────────────────────
  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      noValidate // disable browser native validation (we handle it ourselves)
      className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-5"
    >
      <h3 className="text-white text-xl font-bold mb-1">Send Us a Message</h3>

      {/* Row: Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        <InputField label="Full Name *" error={errors.name}>
          <input
            type="text"
            placeholder="Jane Smith"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={inputClass(!!errors.name)}
          />
        </InputField>

        <InputField label="Email Address *" error={errors.email}>
          <input
            type="email"
            placeholder="jane@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={inputClass(!!errors.email)}
          />
        </InputField>

      </div>

      {/* Row: Phone + Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        <InputField label="Phone Number (optional)" error={errors.phone}>
          <input
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={inputClass(!!errors.phone)}
          />
        </InputField>

        <InputField label="Subject *" error={errors.subject}>
          {/*
           * <select> is a controlled input just like <input>.
           * We style it to match the dark theme using appearance-none
           * and a custom background — native select arrows are hidden.
           */}
          <div className="relative">
            <select
              value={formData.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              className={`${inputClass(!!errors.subject)} appearance-none cursor-pointer`}
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <option value="" disabled style={{ background: "#1e293b" }}>
                Select a topic…
              </option>
              {SUBJECTS.map((s) => (
                <option key={s} value={s} style={{ background: "#1e293b" }}>
                  {s}
                </option>
              ))}
            </select>
            {/* Custom dropdown arrow */}
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              ↓
            </span>
          </div>
        </InputField>

      </div>

      {/* Message */}
      <InputField label="Message *" error={errors.message}>
        <textarea
          rows={5}
          placeholder="Tell us about your property, energy usage, or any questions you have…"
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className={`${inputClass(!!errors.message)} resize-none`}
        />
        {/* Character count */}
        <span className="text-slate-600 text-xs text-right -mt-1">
          {formData.message.length} characters
          {formData.message.length > 0 && formData.message.length < 20 &&
            <span className="text-amber-500/70"> (min 20)</span>
          }
        </span>
      </InputField>

      {/* Privacy note */}
      <p className="text-slate-600 text-xs leading-relaxed">
        By submitting this form you agree to our privacy policy. We never sell
        your data and will only contact you regarding your solar inquiry.
      </p>

      {/* Submit button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={!isSubmitting ? { scale: 1.02, boxShadow: "0 0 25px rgba(245,158,11,0.4)" } : {}}
        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
        className={`w-full py-4 rounded-xl text-base font-bold text-white border-none cursor-pointer transition-all duration-200 ${
          isSubmitting
            ? "bg-amber-500/50 cursor-not-allowed"
            : "bg-amber-500 hover:bg-amber-400"
        }`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-3">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending…
          </span>
        ) : (
          "Send Message →"
        )}
      </motion.button>

    </motion.form>
  );
}

export default ContactForm;
