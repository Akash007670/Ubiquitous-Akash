"use client";
import React from "react";
import SectionHeading from "./SectionHeading";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { skillsData } from "@/lib/data";

const Skills = () => {
  const { ref } = useSectionInView("Skills");
  const fadeInAnimationVariants = {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * index,
      },
    }),
  };
  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[53rem] scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading>My skills</SectionHeading>
      <div className="grid gap-8 text-left sm:grid-cols-2">
        {skillsData.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            className="rounded-xl border border-black/5 bg-gray-100 p-5 dark:bg-white/10"
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            custom={groupIndex}
          >
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2 text-sm text-gray-800">
              {group.skills.map((skill) => (
                <li
                  className="rounded-full bg-white px-3 py-2 borderBlack dark:bg-white/10 dark:text-white/80"
                  key={skill}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
