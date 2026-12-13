import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import styles from "../styles";
import BlueprintCard from "./BlueprintCard";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import useInView from "../hooks/useInView";

const EMAILJS_SERVICE_ID = "service_iu4kcqe";
const EMAILJS_TEMPLATE_ID = "template_g3vapaq";
const API_BASE = "https://api.patzpaul.com";
const EMAILJS_PUBLIC_KEY = "756zF94JZbZfdzzhV";

// Stable reference — passed as an effect dependency in useInView.
const IN_VIEW_OPTIONS = { rootMargin: "200px", threshold: 0 };

const validate = ({ name, email, message }) => {
  const errors = { name: "", email: "", message: "" };
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Enter a valid email.";
  if (!message.trim()) errors.message = "Say something first.";
  return errors;
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [globeRef, globeInView] = useInView(IN_VIEW_OPTIONS);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const [honey, setHoney] = useState("");

  // The API stores the message as a lead in the CRM (api.patzpaul.com). EmailJS stays as a backup
  // notification and as a fallback if the API is unreachable, so no message is lost.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.message) return;

    setSending(true);

    let stored = false;
    try {
      const res = await fetch(`${API_BASE}/v1/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email.trim(),
          message: form.message,
          website: honey,
          source: "portfolio contact",
        }),
      });
      stored = res.ok;
    } catch (error) {
      console.error(error);
    }

    let mailed = false;
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, to_name: "Patrick", from_email: form.email, to_email: "patz.masanja@gmail.com", message: form.message },
        EMAILJS_PUBLIC_KEY
      );
      mailed = true;
    } catch (error) {
      console.error(error);
    }

    setSending(false);
    if (stored || mailed) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } else {
      setErrors((prev) => ({ ...prev, message: "Something went wrong — try again." }));
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
      <motion.div
        variants={fadeIn("left", "tween", 0.1, 1)}
        className="bg-bg border border-divider p-6 sm:p-8"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h2 className={`${styles.sectionHeadText} mb-5`}>Contact</h2>

        {sent ? (
          <BlueprintCard className="p-5">
            <div className="font-heading font-semibold text-ink">Thanks — message sent.</div>
            <p className="text-[13px] text-neutral-800 opacity-80 mt-1.5">
              I&apos;ll get back to you shortly.
            </p>
          </BlueprintCard>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <input type="text" name="website" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden" />
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-neutral-700">Your Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                className="bg-surface border border-divider px-3 py-2.5 text-sm text-ink placeholder:text-neutral-500 focus:outline-none focus:border-accent"
              />
              {errors.name && <span className="text-[11.5px] text-red-600 dark:text-red-400">{errors.name}</span>}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-neutral-700">Your Email</span>
              <input
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email?"
                className="bg-surface border border-divider px-3 py-2.5 text-sm text-ink placeholder:text-neutral-500 focus:outline-none focus:border-accent"
              />
              {errors.email && <span className="text-[11.5px] text-red-600 dark:text-red-400">{errors.email}</span>}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-neutral-700">Your Message</span>
              <textarea
                rows="5"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What would you like to say?"
                className="bg-surface border border-divider px-3 py-2.5 text-sm text-ink placeholder:text-neutral-500 focus:outline-none focus:border-accent resize-y"
              />
              {errors.message && (
                <span className="text-[11.5px] text-red-600 dark:text-red-400">{errors.message}</span>
              )}
            </label>

            <button
              type="submit"
              disabled={sending}
              className="mt-1.5 font-heading font-semibold text-sm bg-accent text-white py-2.5 hover:bg-accent-600 transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {sending ? "Sending…" : "Send"}
            </button>
          </form>
        )}
      </motion.div>

      <motion.div
        variants={fadeIn("right", "tween", 0.1, 1)}
        className="flex flex-col pt-6 sm:pt-8"
      >
        <div ref={globeRef} className="relative w-full h-[380px] sm:h-[460px]">
          {globeInView && <EarthCanvas />}
        </div>
        <div className="flex flex-col gap-3.5 text-[14.5px] mt-2">
          <div>
            <span className="font-semibold text-ink">Email</span>
            <br />
            <a href="mailto:patz.masanja@gmail.com" className="text-accent-700">
              patz.masanja@gmail.com
            </a>
          </div>
          <div>
            <span className="font-semibold text-ink">Phone</span>
            <br />
            <span className="text-neutral-800">+255 753 685 074</span>
          </div>
          <div>
            <span className="font-semibold text-ink">Location</span>
            <br />
            <span className="text-neutral-800">Dar es Salaam, TZ · Remote (GMT+3)</span>
          </div>
          <div>
            <span className="font-semibold text-ink">Elsewhere</span>
            <br />
            <a href="https://github.com/PatzPaul" className="text-accent-700">
              GitHub
            </a>{" "}
            ·{" "}
            <a href="https://linkedin.com/in/patzpaul" className="text-accent-700">
              LinkedIn
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
