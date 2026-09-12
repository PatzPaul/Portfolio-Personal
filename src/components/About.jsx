import { motion } from "framer-motion";

import styles from "../styles";
import BlueprintCard from "./BlueprintCard";
import { skillClusters } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { CloudIcon, DatabaseIcon, GearIcon, NetworkIcon } from "./icons/SkillIcons";

const skillIcons = [CloudIcon, GearIcon, DatabaseIcon, NetworkIcon];

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 0.1)}
        className="mt-4 text-neutral-800 text-[15.5px] max-w-[680px] leading-[1.65]"
      >
        Solutions Architect with 4+ years running production infrastructure
        for a cooling-hardware subscription company in East Africa. I own
        BaridiOS end to end — Keycloak SSO, multi-region AWS, and the ERP now
        tracking 980+ assets and 794 customers, up from 600. Most recently,
        I&apos;ve been folding ML into the stack: credit-risk models built in
        Python alongside the day-to-day DevOps work.
      </motion.p>

      <div className="mt-8 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
        {skillClusters.map((cluster, index) => {
          const Icon = skillIcons[index];
          return (
            <motion.div key={cluster.title} variants={fadeIn("up", "spring", index * 0.15, 0.75)}>
              <BlueprintCard className="p-5 h-full">
                {/* gradient underlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-100 to-transparent" />
                {/* dotted grid texture */}
                <div className="absolute inset-0 dot-grid text-accent-600 opacity-[0.15]" />
                {/* duotone icon watermark */}
                <Icon className="absolute top-3 right-3 w-14 h-14 text-accent-400 opacity-60" />

                <div className="relative">
                  <div className="font-heading font-semibold text-[12px] text-accent-700">
                    {cluster.index}
                  </div>
                  <div className="font-heading font-semibold text-[17px] text-ink mt-1">
                    {cluster.title}
                  </div>
                  <p className="text-[13px] text-neutral-800 opacity-80 mt-1">{cluster.body}</p>
                </div>
              </BlueprintCard>
            </motion.div>
          );
        })}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
