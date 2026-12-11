"use client";

import React, { lazy } from "react";
import LazySection from "@/components/LazySection";

const About = lazy(() => import("@/components/About"));
const Experience = lazy(() => import("@/components/Experience"));
const Projects = lazy(() => import("@/components/Projects"));
const Skills = lazy(() => import("@/components/Skills"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));

export default function HomeSections() {
  return (
    <>
      <LazySection
        id="focus"
        aliasId="about"
        variant="focus"
        className="pt-[clamp(80px,10vw,136px)]"
      >
        <About />
      </LazySection>

      <LazySection
        id="experience"
        variant="experience"
        className="pt-[clamp(88px,11vw,148px)]"
      >
        <Experience />
      </LazySection>

      <LazySection
        id="projects"
        variant="projects"
        className="pt-[clamp(88px,11vw,148px)]"
      >
        <Projects />
      </LazySection>

      <LazySection
        id="skills"
        variant="skills"
        className="pt-[clamp(88px,11vw,148px)]"
      >
        <Skills />
      </LazySection>

      <LazySection
        id="contact"
        variant="contact"
        className="pt-[clamp(88px,11vw,148px)]"
      >
        <ContactSection />
      </LazySection>
    </>
  );
}

export function LazyHomeFooter() {
  return (
    <LazySection as="div" variant="footer" loadMargin="100px 0px 100px 0px">
      <Footer />
    </LazySection>
  );
}
