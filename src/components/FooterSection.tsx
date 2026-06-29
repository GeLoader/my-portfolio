import { Facebook, Github, Linkedin, Heart } from "lucide-react";

const FooterSection = () => (
  <footer className="py-10 bg-card border-t border-border">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <a href="#" className="font-heading font-bold text-xl text-foreground">
            Enrique<span className="text-gradient">.</span>
          </a>
          <p className="text-sm text-muted-foreground mt-1">IT Professional & Software Developer</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {["About", "Skills", "Experience", "Projects", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex gap-3">
          {[Facebook, Github, Linkedin].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-2.5 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
          Enrique Ferolino Jr. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default FooterSection;
