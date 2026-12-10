"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/userData/portfolio-data";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

export default function Projects({ localImages }: { localImages: string[] }) {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Backend", "Next.js", "React", "Vanilla JS", "HTML & CSS"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => {
        const tags = p.tags.map(t => t.toLowerCase());
        const filter = activeFilter.trim().toLowerCase();

        if (filter === "backend") return "category" in p && p.category === "Backend";
        if (filter === "next.js") return tags.includes("next.js");
        if (filter === "react") return tags.includes("react");
        if (filter === "vanilla js") return tags.includes("javascript") || tags.includes("js");
        if (filter === "html & css") return tags.some(t => ["html5", "css3", "html", "css", "bootstrap"].includes(t));
        return false;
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
            className="flex flex-wrap justify-center gap-2 p-2 glass max-w-2xl mx-auto rounded-[24px] border border-border"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-[18px] text-sm font-bold transition-all duration-300 ${
                  activeFilter === filter 
                    ? "bg-primary text-white shadow-lg shadow-primary/25" 
                    : "text-slate-500 hover:text-foreground hover:bg-card/50"
                }`}
              >
                {filter}
              </button>
            ))}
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

