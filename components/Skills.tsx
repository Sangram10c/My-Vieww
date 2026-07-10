import { skills } from "@/utils/skills";
import { motion } from 'motion/react';

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className='space-y-3 mb-2 sm:mb-4 rounded-lg w-full py-2 sm:py-3'
    >
      <p className="premium-label">Tech Stack</p>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          visible: {
            transition: { staggerChildren: 0.02, delayChildren: 0.08 }
          }
        }}
        className="grid grid-cols-7 gap-1 sm:grid-cols-9 sm:gap-1.5 md:grid-cols-11 lg:grid-cols-[repeat(15,minmax(0,1fr))]"
      >
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
              }}
              whileHover={{ y: -3, scale: 1.06, transition: { duration: 0.15 } }}
              whileTap={{ scale: 0.95 }}
              title={skill.name}
              className="premium-skill-tile group cursor-pointer"
              style={{
                // @ts-expect-error CSS custom properties
                "--skill-color": skill.color,
                "--skill-color-dark": skill.colorDark || skill.color,
              }}
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-[var(--skill-color)] dark:text-[var(--skill-color-dark)] transition-transform group-hover:scale-110 drop-shadow-sm" />

              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 text-[9px] font-medium text-white bg-neutral-900/90 dark:bg-violet-950/95 border border-white/10 rounded-md pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap backdrop-blur-sm">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default Skills;
