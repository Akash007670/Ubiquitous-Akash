"use client";
import React from "react";
import { motion } from "framer-motion";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
type ProjectProps = (typeof projectsData)[number] & {
  featured?: boolean;
};

const Project = ({
  title,
  description,
  tags,
  githubLink,
  liveLink,
  imageUrl,
  featured = false,
}: ProjectProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className={`group overflow-hidden rounded-3xl border border-black/5 bg-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-white/10 ${
        featured ? "lg:grid lg:grid-cols-[1.05fr_0.95fr]" : "h-full"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-gray-200 dark:bg-white/5 ${
          featured ? "min-h-[24rem] lg:min-h-[31rem]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={imageUrl}
          alt={`${title} project preview`}
          fill
          quality={95}
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 55vw"
              : "(max-width: 768px) 100vw, 50vw"
          }
          className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
      </div>

      <div
        className={`flex flex-col ${
          featured ? "p-8 sm:p-10 lg:p-12" : "p-6 sm:p-8"
        }`}
      >
        {featured && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 dark:text-white/50">
            Featured project
          </p>
        )}
        <div className="flex items-start justify-between gap-4">
          <h3
            className={`font-semibold tracking-tight ${
              featured ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            {title}
          </h3>
          <div className="flex gap-2">
            <a
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-gray-700 transition hover:-translate-y-1 hover:text-gray-950 dark:bg-white/10 dark:text-white/70"
              href={githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${title} source code`}
            >
              <BsGithub />
            </a>
            <a
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-gray-700 transition hover:-translate-y-1 hover:text-gray-950 dark:bg-white/10 dark:text-white/70"
              href={liveLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${title} live project`}
            >
              <FaExternalLinkAlt />
            </a>
          </div>
        </div>

        <p
          className={`mt-4 leading-7 text-gray-700 dark:text-white/70 ${
            featured ? "text-base" : "text-sm"
          }`}
        >
          {description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              className="rounded-full bg-white px-3 py-1.5 text-[0.68rem] uppercase tracking-wider text-gray-600 borderBlack dark:bg-white/10 dark:text-white/70"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

export default Project;
