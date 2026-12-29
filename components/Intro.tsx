"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import akashImage from "@/public/Akash.jpeg";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useSectionInView } from "@/lib/hooks";

const Intro = () => {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 max-w-[70rem] scroll-mt-[100rem] sm:mb-0"
    >
      <div className="grid items-center gap-12 text-center md:grid-cols-[minmax(0,1fr)_24rem] md:text-left lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div>
          <motion.p
            className="mb-4 px-4 text-xs font-semibold uppercase tracking-[0.28em] text-gray-500 dark:text-white/60 md:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Hello, I am Akash
          </motion.p>
          <motion.h1
            className="mb-6 px-4 text-4xl font-semibold !leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl md:px-0"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Frontend Engineer{" "}
            <span className="text-gray-400 dark:text-white/40">
              crafting scalable digital experiences.
            </span>
          </motion.h1>
          <motion.p
            className="mb-10 max-w-[38rem] px-4 text-sm leading-7 text-gray-700 dark:text-white/70 sm:text-base md:px-0"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            With 4 years of professional experience building scalable web
            applications with React, JavaScript, and TypeScript. My focus is
            enterprise workflows, reusable component libraries, API
            integrations, and performance-focused interfaces.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 px-4 text-lg font-medium sm:flex-row md:justify-start md:px-0"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1,
            }}
          >
            <Link
              href="#contact"
              className="group bg-gray-900 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 hover:bg-gray-950 active:scale-105 transition"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
            >
              Contact me here{" "}
              <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
            </Link>

            <a
              className="group bg-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10"
              href="/Akash-Resume.pdf"
              download
            >
              My Resume{" "}
              <HiDownload className="opacity-60 group-hover:translate-y-1 transition" />
            </a>

            <a
              className="bg-white p-4 text-gray-700 hover:text-gray-950 flex items-center gap-2 rounded-full focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60"
              href="https://www.linkedin.com/in/developer-akash/"
              target="_blank"
            >
              <BsLinkedin />
            </a>

            <a
              className="bg-white p-4 text-gray-700 flex items-center gap-2 text-[1.35rem] rounded-full focus:scale-[1.15] hover:scale-[1.15] hover:text-gray-950 active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60"
              href="https://github.com/Akash007670"
              target="_blank"
            >
              <FaGithubSquare />
            </a>
          </motion.div>
        </div>

        <div className="flex items-center justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-[#fbe2e3] via-[#dbd7fb] to-[#b8e0d4] blur-2xl dark:from-[#946263] dark:via-[#676394] dark:to-[#3f8172]" />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "tween",
                duration: 0.2,
              }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <Image
                  src={akashImage}
                  alt="Akash portrait"
                  quality={95}
                  priority={true}
                  className="h-[22rem] w-[22rem] rounded-[2rem] border-[0.35rem] border-white object-cover shadow-2xl sm:h-96 sm:w-96 lg:h-[26rem] lg:w-[26rem]"
                />
                <div className="absolute -left-5 top-8 rounded-full border border-white/20 bg-gray-900 px-4 py-2 text-xs font-medium text-white shadow-xl dark:bg-white dark:text-gray-900">
                  4 years experience
                </div>
              </motion.div>
            </motion.div>

            <motion.span
              className="absolute -bottom-3 -right-3 text-4xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 125,
                delay: 0.1,
                duration: 0.7,
              }}
            >
              👋
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
