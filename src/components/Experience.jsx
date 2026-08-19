import { motion } from "framer-motion";

import styles from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ExperienceCard = ({ experience, index }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.15, 0.75)}
    className={`grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-3 sm:gap-6 py-6 border-t border-divider ${
      index === experiences.length - 1 ? "border-b" : ""
    }`}
  >
    <div className="font-heading font-semibold text-[13px] text-neutral-600">
      {experience.date}
    </div>
    <div>
      <div className="font-heading font-semibold text-[19px] text-ink">{experience.title}</div>
      <div className="text-[13.5px] text-accent-700 mb-2">
        {experience.company_name} · {experience.location}
      </div>
      <ul className="list-disc pl-[18px] text-sm leading-[1.65] text-neutral-800 space-y-1">
        {experience.points.map((point, i) => (
          <li key={`experience-point-${i}`}>{point}</li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I&apos;ve done so far</p>
        <h2 className={styles.sectionHeadText}>Experience</h2>
      </motion.div>

      <div className="mt-7 flex flex-col">
        {experiences.map((experience, index) => (
          <ExperienceCard key={experience.title} experience={experience} index={index} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
