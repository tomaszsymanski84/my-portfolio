"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p>
        As a Full Stack Developer with over 9 years of experience, I specialize in designing and developing 
comprehensive, user-centric applications that drive business growth and enhance user engagement. I possess 
deep expertise in front-end technologies such as <strong>React</strong>, <strong>Angular</strong>, and <strong>Vue.js</strong>, combined with strong backend 
skills in <strong>Java</strong> , <strong> Node.js </strong> , and <strong> Python </strong>  — enabling me to deliver seamless, end-to-end solutions that meet both 
technical specifications and user expectations. My background includes building scalable RESTful APIs, 
integrating third-party services, and crafting intuitive, responsive user interfaces. I have a proven track record 
of implementing robust <strong> CI/CD </strong>  pipelines using tools like <strong> Docker </strong> , <strong>Jenkins</strong> , and <strong>GitLab CI</strong> , ensuring reliable and 
efficient deployment workflows. I excel in collaborative environments, leading cross-functional teams, 
mentoring junior developers, and delivering projects on schedule and within scope. I adhere to clean code 
principles, follow best practices in software architecture, and prioritize maintainability, security, and 
performance in all my work. Passionate about innovation and continuous learning, I stay current with industry 
trends and emerging technologies to deliver innovative solutions that provide long-term value.
      </p>

      <p>
        <span className="italic">When I'm not coding</span>, I enjoy playing
        video games, watching movies, and playing with my dog. I also enjoy{" "}
        <span className="font-medium">learning new things</span>. I am currently
        learning about{" "}
        <span className="font-medium">history and philosophy</span>. I'm also
        learning how to play the guitar.
      </p>
    </motion.section>
  );
}
