import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import profileAvatar from "@/assets/profile-avatar.jpg";
import { MapPin, Calendar, Briefcase } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label="About" title="About Me" description="Get to know me better" />
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <AnimatedSection delay={0.1} className="flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-elevated border-2 border-primary/20">
              <img src={profileAvatar} alt="Enrique Ferolino Jr." className="w-full h-full object-cover bg-accent" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-xl bg-primary/10 border border-primary/20 backdrop-blur-sm" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 backdrop-blur-sm" />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
            IT Professional & Software Developer
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I'm Enrique Ferolino Jr., an IT professional from Sindangan, Zamboanga del Norte, Philippines. With a Bachelor of Science in Information Technology, I have experience in web development, software solutions, and technical support.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I worked as an IT Staff at LGU Siayan from 2019 to 2022 managing websites and computerized systems. Then I worked as a Software Developer from 2022 to 2023, handling website management, updates, hosting, and SEO. I have built projects like government systems, Shopify stores, and more using WordPress, React, PHP, VB.Net, Excel VBA, MSSQL, and other tools.
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { icon: MapPin, text: "Sindangan, Zamboanga del Norte" },
              { icon: Calendar, text: "Born January 20, 1996" },
              { icon: Briefcase, text: "3+ Years Experience" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary px-3 py-2 rounded-lg">
                <Icon size={16} className="text-primary" />
                {text}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default AboutSection;
