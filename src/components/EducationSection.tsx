import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science in Information Technology",
    school: "Saint Joseph College of Sindangan Incorporated",
    year: "2017 – 2018",
    icon: GraduationCap,
  },
  {
    degree: "Computer System Servicing (CSS) NC II",
    school: "TESDA – Goleo, Sindangan, Zamboanga del Norte",
    year: "November 2017",
    icon: Award,
  },
  {
    degree: "Secondary Education (ALS A&E Testing)",
    school: "Alternative Learning System",
    year: "2012 – 2013",
    icon: GraduationCap,
  },
  {
    degree: "Primary Education",
    school: "Sindangan Pilot Demonstration School",
    year: "2009 – 2010",
    icon: GraduationCap,
  },
];

const EducationSection = () => (
  <section id="education" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label="Education" title="Educational Background" description="My academic journey" />
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {education.map((edu, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="bg-card rounded-xl p-6 shadow-card border border-border hover-lift h-full">
              <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-4">
                <edu.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-1">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground mb-2">{edu.school}</p>
              <span className="text-xs font-medium text-primary">{edu.year}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
