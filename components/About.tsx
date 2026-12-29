"use client";
import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useSectionInView } from "@/lib/hooks";

const About = () => {
  const { ref } = useSectionInView("About");
  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[70rem] scroll-mt-28 sm:mb-40"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <div className="overflow-hidden rounded-3xl border border-black/5 bg-gray-100 dark:bg-white/10">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 text-white sm:p-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
              My approach
            </p>
            <h3 className="text-3xl font-semibold !leading-tight sm:text-4xl">
              I turn complex requirements into maintainable frontend
              experiences.
            </h3>
            <p className="mt-6 text-sm leading-7 text-white/70">
              From enterprise workflows and reusable component libraries to API
              integrations and performance-focused interfaces, I focus on
              solutions that remain clear, scalable, and easy to evolve.
            </p>
          </div>

          <div className="p-8 sm:p-10">
            <p className="mb-5 text-base leading-8 text-gray-700 dark:text-white/75">
              My name is Akash Kumar, and I hold a Bachelor&apos;s degree in
              Computer Science from Lovely Professional University. I&apos;m a{" "}
              <span className="font-semibold text-gray-950 dark:text-white">
                Frontend Engineer
              </span>{" "}
              with 4 years of professional experience building scalable web
              applications using React, JavaScript, and TypeScript.
            </p>
            <p className="text-base leading-8 text-gray-700 dark:text-white/75">
              I specialize in translating complex business requirements into
              maintainable frontend solutions. I also have exposure to backend
              development and enjoy working across the stack when a product
              needs it. When I&apos;m not coding, I enjoy movies, anime,
              football, and learning new things.
            </p>
          </div>
        </div>

        <div className="grid border-t border-black/5 sm:grid-cols-3 dark:border-white/10">
          <div className="p-6 text-center sm:border-r sm:border-black/5 dark:sm:border-white/10">
            <p className="text-3xl font-semibold">4 years</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/50">
              Professional frontend experience
            </p>
          </div>
          <div className="border-t border-black/5 p-6 text-center sm:border-r sm:border-t-0 dark:border-white/10 dark:sm:border-white/10">
            <p className="text-3xl font-semibold">40+</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/50">
              Configurable KPI inputs built
            </p>
          </div>
          <div className="border-t border-black/5 p-6 text-center sm:border-t-0 dark:border-white/10">
            <p className="text-3xl font-semibold">22</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/50">
              Modular npm components
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
