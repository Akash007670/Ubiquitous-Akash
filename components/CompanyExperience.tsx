"use client";

import React from "react";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { companyExperiencesData } from "@/lib/data";

type CompanyExperienceProps = (typeof companyExperiencesData)[number];

const CompanyExperience = ({
  companyName,
  companyImage,
  websiteScreenshot,
  websiteUrl,
  role,
  date,
  achievements,
  skills,
}: CompanyExperienceProps) => {
  return (
    <article className="mb-10 overflow-hidden rounded-2xl border border-black/5 bg-gray-100 dark:bg-white/10">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <Image
              src={companyImage}
              alt={`${companyName} logo`}
              width={64}
              height={64}
              unoptimized
              className="h-16 w-16 rounded-xl border border-black/5 bg-white object-contain p-2"
            />
            <div>
              <h3 className="text-2xl font-semibold">{companyName}</h3>
              <p className="text-gray-700 dark:text-white/70">{role}</p>
              <p className="text-sm text-gray-500 dark:text-white/50">{date}</p>
            </div>
          </div>

          <h4 className="mb-3 font-semibold">Achievements & work</h4>
          <ul className="mb-6 space-y-3 text-sm leading-relaxed text-gray-700 dark:text-white/75">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900 dark:bg-white" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>

          <h4 className="mb-3 font-semibold">Skills used</h4>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-white px-3 py-1.5 text-xs text-gray-700 borderBlack dark:bg-white/10 dark:text-white/70"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="group relative block min-h-[20rem] overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl"
        >
          <Image
            src={websiteScreenshot}
            alt={`${companyName} website preview`}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm text-white shadow-lg">
            Visit website <FaExternalLinkAlt />
          </span>
        </a>
      </div>
    </article>
  );
};

export default CompanyExperience;
