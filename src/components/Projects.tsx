"use client";

import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Store",
    description:
      "A premium digital marketplace with real-time inventory, secure payments, and a sleek user interface.",
    tech: ["Next.js", "TailwindCSS", "Stripe", "PostgreSQL"],
    link: "https://ecommerce-delta-dun.vercel.app/",
    github: "#",
    color: "#a78bfa",
  },
  {
    title: "Apex Helmets",
    description:
      "A high-end gear shop featuring 3D product previews and a seamless checkout experience for enthusiasts.",
    tech: ["React", "Three.js", "Framer Motion", "Node.js"],
    link: "https://agv-ecommerce.vercel.app/",
    github: "#",
    color: "#fb923c",
  },
  {
    title: "MNG Constructions",
    description:
      "A modern construction firm website showcasing portfolio, services, and real-time project tracking.",
    tech: ["TypeScript", "Next.js", "Framer Motion", "Prisma"],
    link: "#",
    github: "#",
    color: "#60a5fa",
  },
  {
    title: "Tamil Content Hub",
    description:
      "A localized digital platform dedicated to high-quality Tamil content creation and community engagement.",
    tech: ["Next.js", "TailwindCSS", "Firebase", "I18n"],
    link: "#",
    github: "https://github.com/minekindom07/tamil-techies",
    color: "#f472b6",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-16 md:py-24 lg:py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-sm">03.</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Featured Projects
            </h2>
            <div className="flex-1 h-px bg-border ml-4 max-w-[200px]" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-muted text-lg max-w-2xl mt-4 mb-12">
            A selection of my recent works. Building scalable applications with a
            focus on excellent design and user experience.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={0.1 + index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                onClick={() => {
                  if (project.link !== "#") {
                    window.open(project.link, "_blank", "noopener,noreferrer");
                  }
                }}
                className={`group relative flex flex-col justify-between h-full rounded-2xl border border-border bg-card p-6 overflow-hidden transition-all duration-300 hover:border-accent/30 hover:shadow-2xl hover:shadow-black/40 ${
                  project.link !== "#" ? "cursor-pointer" : ""
                }`}
                style={
                  {
                    "--brand-color": project.color,
                  } as React.CSSProperties
                }
              >
                <div className="relative z-10 flex-col flex h-full">
                  {/* Top icons */}
                  <div className="flex justify-between items-center mb-6 text-muted">
                    <svg
                      className="w-10 h-10 text-accent opacity-80"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                      />
                    </svg>

                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-20 hover:text-accent transition-colors"
                        aria-label="GitHub Link"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-5 h-5"
                          fill="currentColor"
                        >
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                        </svg>
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-20 hover:text-accent transition-colors"
                        aria-label="External Link"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Text */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm flex-grow mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-muted/80">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
