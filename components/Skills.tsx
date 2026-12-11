import React from "react";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiCplusplus,
  SiKotlin,
  SiLua,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiExpress,
  SiNestjs,
  SiSocketdotio,
  SiPytorch,
  SiScikitlearn,
  SiOpencv,
  SiStreamlit,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiNvidia,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiVercel,
  SiNeovim,
  SiPostman,
  SiDjango,
  SiSpringboot,
  SiSqlite,
} from "react-icons/si";
import {
  FaReact,
  FaJava,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaAws,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { Cpu, Server, Layout, Code2, Wrench } from "lucide-react";

interface SkillItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SkillGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
  spanClass: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    eyebrow: "01 · Models & Perception",
    title: "AI, ML & Vision",
    description:
      "Deep neural architectures, real-time Ultralytics YOLO detection, Hybrid RAG retrieval, and synthetic data generation.",
    accent: "var(--accent-amber)",
    spanClass: "lg:col-span-6",
    icon: Cpu,
    skills: [
      { name: "PyTorch", icon: SiPytorch },
      { name: "Nvidia NeMo", icon: SiNvidia },
      { name: "OpenCV", icon: SiOpencv },
      { name: "Scikit-Learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "Streamlit", icon: SiStreamlit },
      { name: "Jupyter", icon: SiJupyter },
    ],
  },
  {
    id: "backend-data",
    eyebrow: "02 · APIs & Persistence",
    title: "Backend & Data",
    description:
      "Async ASGI inference servers, transactional locking in Spring Boot 3, relational datastores, and real-time websockets.",
    accent: "var(--accent-violet)",
    spanClass: "lg:col-span-6",
    icon: Server,
    skills: [
      { name: "Django ASGI", icon: SiDjango },
      { name: "Spring Boot 3", icon: SiSpringboot },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "Socket.io", icon: SiSocketdotio },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Prisma", icon: SiPrisma },
    ],
  },
  {
    id: "web-mobile",
    eyebrow: "03 · Client Surfaces",
    title: "Web & Mobile",
    description:
      "App Router web interfaces, interactive dashboards, and offline-native Expo / React Native mobile clients.",
    accent: "var(--accent-emerald)",
    spanClass: "lg:col-span-4",
    icon: Layout,
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: FaReact },
      { name: "React Native", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    id: "languages",
    eyebrow: "04 · Core Languages",
    title: "Languages",
    description:
      "Python for ML research & pipelines, TypeScript & Java for production services, and C++/Kotlin for performance.",
    accent: "var(--text-primary)",
    spanClass: "lg:col-span-4",
    icon: Code2,
    skills: [
      { name: "Python", icon: SiPython },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Java", icon: FaJava },
      { name: "C++", icon: SiCplusplus },
      { name: "Kotlin", icon: SiKotlin },
      { name: "Lua", icon: SiLua },
    ],
  },
  {
    id: "tooling",
    eyebrow: "05 · Delivery & Ops",
    title: "Infra & Tooling",
    description:
      "Containerized environments, Linux workflows, cloud deployments, and keyboard-first editor setups.",
    accent: "var(--accent-coral)",
    spanClass: "lg:col-span-4",
    icon: Wrench,
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "Linux", icon: FaLinux },
      { name: "Git", icon: FaGitAlt },
      { name: "AWS", icon: FaAws },
      { name: "Vercel", icon: SiVercel },
      { name: "Neovim", icon: SiNeovim },
      { name: "VS Code", icon: VscVscode },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="pt-[clamp(88px,11vw,148px)]">
      <div className="editorial-wrap">
        <p className="editorial-eyebrow mb-5">04 · Engineering Stack</p>

        <div className="mb-9">
          <h2 className="font-display text-[clamp(32px,4.5vw,62px)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
            Tools across <em className="editorial-em">models</em>, backends and{" "}
            <em className="editorial-em">edge</em>
          </h2>
          <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-[var(--text-muted)]">
            Every layer required to train a deep learning model, ground it with retrieval, and
            deliver reliable low-latency software.
          </p>
        </div>

        {/* 12-Column Midnight Obsidian Bento Stack Grid (matches GitHub profile layout) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className={`bento-card bento-card-hover flex flex-col justify-between p-6 sm:p-7 ${group.spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-[11.5px] font-medium tracking-[0.12em] uppercase"
                      style={{ color: group.accent }}
                    >
                      {group.eyebrow}
                    </span>
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--bg-surface-2)]"
                      style={{ color: group.accent }}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[24px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1.5 font-mono text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <skill.icon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
