import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { scrollToSection } from "@/lib/utils";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}tech_portfolio_background.png)`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            IT Professional & Software Developer
          </motion.div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground dark:text-foreground mb-4 leading-tight">
            Hi, I'm{" "}
            <span className="text-gradient">Enrique Ferolino Jr.</span>
          </h1>

          <p className="text-lg sm:text-xl text-primary-foreground/70 dark:text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            I know web development and software solutions. I am ready to take on challenging projects and get things done.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              onClick={(e) => scrollToSection(e, "#projects")}
              className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold shadow-elevated hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              View Projects <ArrowDown size={18} />
            </motion.a>
            {/* <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/Enrique_Ferolino_Resume.pdf"
              download
              className="px-8 py-3.5 rounded-lg border border-primary/30 text-primary font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2"
            >
              <Download size={18} /> Download Resume
            </motion.a> */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="px-8 py-3.5 rounded-lg border border-primary/30 text-primary font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2"
            >
              <Mail size={18} /> Contact Me
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
