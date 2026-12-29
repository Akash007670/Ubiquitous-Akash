"use client";

import React from "react";
import SectionHeading from "./SectionHeading";
import CompanyExperience from "./CompanyExperience";
import { useSectionInView } from "@/lib/hooks";
import { companyExperiencesData, experiencesData } from "@/lib/data";

const Experience = () => {
  const { ref } = useSectionInView("Experience", 0.5);
  return (
    <section
      ref={ref}
      id="experience"
      className="scroll-mt-28 mb-28 max-w-[70rem] sm:mb-40"
    >
      <SectionHeading>My experience</SectionHeading>
      <div className="mb-10 rounded-2xl border border-black/5 bg-gray-100 p-6 dark:bg-white/10">
        {experiencesData.map((item) => (
          <div key={item.title}>
            <p className="text-sm uppercase tracking-wider text-gray-500 dark:text-white/50">
              Education
            </p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-700 dark:text-white/70">{item.location}</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/50">
              {item.date}
            </p>
            <p className="mt-3 text-sm text-gray-700 dark:text-white/75">
              {item.description}
            </p>
          </div>
        ))}
      </div>
      {companyExperiencesData.map((company) => (
        <CompanyExperience key={company.companyName} {...company} />
      ))}
    </section>
  );
};

export default Experience;
