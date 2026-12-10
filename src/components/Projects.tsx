"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/userData/portfolio-data";
import { ExternalLink, ArrowUpRight, LayoutGrid, Server } from "lucide-react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

export default function Projects({ localImages }: { localImages: string[] }) {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("Frontend");

  const frontendCount = projects.filter(
    (project) => !("category" in project && project.category === "Backend"),
  ).length;
  const filters = [
    { label: "Frontend", count: frontendCount, icon: LayoutGrid },
    { label: "Backend", count: projects.length - frontendCount, icon: Server },
  ];

  const filteredProjects = projects.filter((project) => {
    const isBackend = "category" in project && project.category === "Backend";
    return activeFilter === "Backend" ? isBackend : !isBackend;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-4"
          >
            Portfolio
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mb-12"
          >
            Featured <span className="gradient-text">Projects.</span>
          </motion.h3>

          {/* Filter Navigation */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto w-fit rounded-2xl border border-border bg-card/60 p-1.5 shadow-xl shadow-black/5 backdrop-blur-xl"
          >
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex items-center gap-1"
            >
              {filters.map(({ label, count, icon: Icon }) => {
                const isActive = activeFilter === label;

                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveFilter(label)}
                    aria-pressed={isActive}
                    className={`relative flex min-w-[138px] items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-w-[156px] ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-project-filter"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-primary shadow-lg shadow-primary/25"
                      />
                    )}
                    <Icon
                      size={17}
                      aria-hidden="true"
                      className="relative z-10"
                    />
                    <span className="relative z-10">{label}</span>
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] leading-none ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const screenshotUrl = project.image && localImages.includes(project.image) ? project.image : null;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                    layout: { duration: 0.4, ease: "easeInOut" }
                  }}
                  className="group relative glass rounded-[40px] border border-border overflow-hidden hover:border-primary/20 transition-all duration-500 shadow-sm hover:shadow-xl"
                >
                  {/* Project Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    {screenshotUrl ? (
                      <Image
                        src={screenshotUrl}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        loading={project.id === "proj-1" ? "eager" : "lazy"}
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div aria-hidden="true" className="absolute inset-0 grid place-content-center bg-gradient-to-br from-primary/15 to-secondary/10 px-6 text-center text-xl font-black text-foreground">
                        {project.title}
                      </div>
                    )}
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-black text-primary uppercase tracking-widest mb-2 block">{project.type}</span>
                        <h4 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">{project.title}</h4>
                      </div>
                      <ArrowUpRight className="text-slate-400 group-hover:text-primary group-hover:rotate-45 transition-all duration-500" />
                    </div>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                      {project.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-card border border-border rounded-lg text-[10px] font-bold text-slate-500 dark:text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-semibold hover:border-primary"
                      >
                        <FaGithub aria-hidden="true" /> Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                        >
                          <ExternalLink size={16} aria-hidden="true" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

