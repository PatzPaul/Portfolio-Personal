import styles from "../styles";
import { ComputersCanvas } from "./canvas";
import { workUrl } from "../constants";
import ScrambleText from "./ScrambleText";

const Hero = () => {
  return (
    <section
      id="hero"
      className="max-w-[1180px] mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="wf-dot w-2 h-2 bg-accent" />
          <span className="font-heading font-semibold text-[12px] tracking-[0.1em] uppercase text-accent-700">
            <ScrambleText text="Solutions Architect · DevOps & Infrastructure" duration={1300} />
          </span>
        </div>

        <h1 className={styles.heroHeadText}>
          <ScrambleText text="Patrick Paul Masanja" />
        </h1>

        <p className={styles.heroSubText}>
          I design and run the infrastructure that production businesses
          depend on — from multi-region AWS to the platform behind
          6,000+ active assets. Lately, folding ML into the stack.
        </p>

        <div className="flex gap-3 mt-1.5">
          <a
            href={workUrl}
            className="inline-flex items-center justify-center font-heading font-semibold text-sm bg-accent text-white px-5 py-2.5 hover:bg-accent-600 transition-colors"
          >
            Work with me
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center font-heading font-semibold text-sm border border-divider text-ink px-5 py-2.5 hover:bg-ink/5 transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center font-heading font-semibold text-sm border border-divider text-ink px-5 py-2.5 hover:bg-ink/5 transition-colors"
          >
            Get in Touch
          </a>
          <a
            href="https://wa.me/255753685074?text=Hello%20Patrick%2C%20I%27d%20like%20to%20ask%20about%20an%20infrastructure%20health%20audit."
            className="inline-flex items-center justify-center font-heading font-semibold text-sm border border-divider text-ink px-5 py-2.5 hover:bg-ink/5 transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="relative w-full h-[380px] sm:h-[460px]">
        <ComputersCanvas />
      </div>
    </section>
  );
};

export default Hero;
