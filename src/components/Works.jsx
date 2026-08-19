import { motion } from "framer-motion";

import styles from "../styles";
import BlueprintCard from "./BlueprintCard";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({ index, name, description, tags, image, liveUrl, sourceUrl }) => {
  const linkUrl = liveUrl || sourceUrl;
  const linkLabel = liveUrl ? "Live" : "GitHub";

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.15, 0.75)}>
      <BlueprintCard className="group overflow-hidden">
        <div className="relative h-[170px]">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center font-mono text-[10.5px] text-neutral-600"
              style={{
                background:
                  "repeating-linear-gradient(135deg, #e7e7ea 0 8px, #f5f5f8 8px 16px)",
              }}
            >
              product shot — {name}
            </div>
          )}
          {linkUrl && (
            <a
              href={linkUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 flex items-center justify-center gap-3 bg-accent-900/80 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <span className="font-heading font-semibold text-sm bg-bg text-ink px-4 py-2">
                {linkLabel}
              </span>
            </a>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-heading font-semibold text-[17px] text-ink">{name}</h3>
          <p className="mt-1 text-[13px] text-neutral-800 opacity-80">{description}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center text-[11px] tracking-[0.02em] px-2.5 py-1 bg-accent-100 text-accent-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </BlueprintCard>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects</h2>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
