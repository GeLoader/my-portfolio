import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Software Developer (Virtual Assistant)",
    company: "Work From Home",
    period: "2022 – 2025",
    tasks: [
      "Managed and maintained multiple websites across different domains",
      "Performed routine updates, backups, and security checks",
      "Diagnosed and resolved technical website issues (broken links, plugin conflicts, layout bugs)",
      "Built responsive, mobile-friendly pages using HTML, CSS, JavaScript, and WordPress",
      "Managed hosting environments, DNS configurations, and SSL certificate renewals",
      "Optimized page speed and applied basic on-page SEO (meta tags, alt text, heading structure)",
    ],
  },
  {
    title: "Job Order – IT Staff",
    company: "Local Government Unit of Siayan, Zamboanga del Norte",
    period: "2019 – 2022",
    tasks: [
      "Managing and developing website and computerized system",
      "Trainer of Basic Digital Literacy Training at Siayan Tech4ED",
      "Handling technical assistance in software and hardware",
      "Video and Photo Editing",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label="Experience" title="Work Experience" description="My professional journey" />
      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-0.5 bg-border" />

        {experiences.map((exp, i) => (
          <AnimatedSection key={i} delay={i * 0.15} className="relative pl-16 lg:pl-20 pb-12 last:pb-0">
            {/* Timeline dot */}
            <div className="absolute left-4 lg:left-6 top-1 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-card" />

            <div className="bg-card rounded-xl p-6 shadow-card border border-border hover-lift">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                {exp.period}
              </span>
              <h3 className="font-heading font-bold text-lg text-foreground mb-1">{exp.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 flex items-center gap-1.5">
                <Briefcase size={14} /> {exp.company}
              </p>
              <ul className="space-y-2">
                {exp.tasks.map((task, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
