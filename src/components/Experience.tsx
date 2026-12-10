"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { portfolioData } from "@/userData/portfolio-data";

export default function Experience() {
  const { internships, volunteering, courses } = portfolioData;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Briefcase size={14} className="text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
              Experience & Learning
            </span>
          </div>
          <h3 className="text-4xl md:text-6xl font-black text-foreground">
            My <span className="gradient-text">Journey.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h4 className="text-2xl font-black mb-6 flex items-center gap-3">
              <Briefcase className="text-primary" />
              Internships
            </h4>
            <div className="space-y-5">
              {internships.map((internship, index) => (
                <motion.article
                  key={internship.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-3xl border border-border p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h5 className="text-lg font-black text-foreground">
                        {internship.role}
                      </h5>
                      <p className="font-bold text-primary">
                        {internship.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground">
                      <Calendar size={14} className="text-primary" />
                      {internship.period}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {internship.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-black mb-6 flex items-center gap-3">
              <GraduationCap className="text-primary" />
              Courses & Training
            </h4>
            <div className="space-y-5">
              {courses.map((course, index) => (
                <motion.article
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-3xl border border-border p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h5 className="text-lg font-black text-foreground">
                        {course.name}
                      </h5>
                      <p className="font-bold text-primary">
                        {course.provider}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground">
                      <Calendar size={14} className="text-primary" />
                      {course.period}
                    </span>
                  </div>
                  {course.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {course.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 rounded-lg bg-card border border-border text-xs font-semibold text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h4 className="text-2xl font-black mb-6 flex items-center gap-3">
            <Users className="text-primary" />
            Volunteering
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {volunteering.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl border border-border p-6"
              >
                <h5 className="text-lg font-black text-foreground">
                  {item.role}
                </h5>
                <p className="font-bold text-primary">{item.organization}</p>
                <div className="my-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={14} className="text-primary" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    {item.location}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
