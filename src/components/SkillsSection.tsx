import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { Code, Wrench, Monitor, Palette } from "lucide-react";

const skillCategories = [
  {
    title: "Web Development",
    icon: Code,
    skills: [
      { name: "WordPress", level: 80 },
      { name: "HTML & CSS", level: 80 },
      { name: "React", level: 65 },
      { name: "PHP", level: 60 },
      { name: "Elementor", level: 70 },
      { name: "Shopify / Liquid", level: 60 },
    ],
  },
  {
    title: "Programming & Databases",
    icon: Monitor,
    skills: [
      { name: "Visual Basic / VB.Net", level: 70 },
      { name: "JavaScript", level: 65 },
      { name: "Excel VBA", level: 65 },
      { name: "MySQL", level: 65 },
      { name: "MSSQL", level: 60 },
      { name: "PostgreSQL", level: 55 },
    ],
  },
  {
    title: "Design & Media",
    icon: Palette,
    skills: [
      { name: "Adobe Photoshop", level: 75 },
      { name: "Adobe Premiere Pro", level: 70 },
      { name: "CapCut / Filmora", level: 80 },
      { name: "Visual Graphics Design", level: 72 },
    ],
  },
  {
    title: "Technical & IT Support",
    icon: Wrench,
    skills: [
      { name: "Troubleshooting", level: 90 },
      { name: "Hardware & Software Installation", level: 85 },
      { name: "Hosting & DNS Management", level: 75 },
      { name: "SEO Optimization", level: 70 },
      { name: "Computer System Servicing", level: 80 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="text-sm font-medium text-foreground">{name}</span>
      <span className="text-xs text-muted-foreground">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-secondary overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: "var(--gradient-primary)" }}
      />
    </div>
  </div>
);

const SkillsSection = () => (
  <section id="skills" className="relative py-20 lg:py-28 bg-muted/50 overflow-hidden">
    <div
      className="absolute inset-0 opacity-[0.15]"
      style={{ backgroundImage: `url(${import.meta.env.BASE_URL}tech_portfolio_background.png)`, backgroundSize: "cover", backgroundPosition: "center" }}
    />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <SectionHeading label="Skills" title="My Skills" description="Technologies and tools I work with" />
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {skillCategories.map((cat, i) => (
          <AnimatedSection key={cat.title} delay={i * 0.1}>
            <div className="bg-card rounded-xl p-6 shadow-card hover-lift border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-primary/10">
                  <cat.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">{cat.title}</h3>
              </div>
              {cat.skills.map((skill, j) => (
                <SkillBar key={skill.name} {...skill} delay={0.3 + j * 0.1} />
              ))}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
