"use client";
import React from "react";
import SectionHeading from "./SectionHeading";
import { projectsData } from "@/lib/data";
import Project from "./Project";
import { useSectionInView } from "@/lib/hooks";

const Projects = () => {
  const { ref } = useSectionInView("Projects", 0.5);
  return (
    <section
      ref={ref}
      id="projects"
      className="scroll-mt-28 mb-28 max-w-[70rem] sm:mb-40"
    >
      <SectionHeading>My projects</SectionHeading>
      <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-sm leading-7 text-gray-600 dark:text-white/60 sm:text-base">
        Selected frontend work spanning component libraries, data tools,
        e-commerce, and authenticated applications.
      </p>
      <Project {...projectsData[0]} featured />
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {projectsData.slice(1).map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
