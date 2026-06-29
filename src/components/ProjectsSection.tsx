import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { ExternalLink, Github, Globe, Monitor, Film, ShoppingBag, Heart, ShieldCheck, Users, Code2, PlusCircle } from "lucide-react";

const projects = [
  {
    title: "Government Website & Systems",
    description: "Developed and maintained the official website and computerized systems for the Local Government Unit of Siayan.",
    tags: ["VB.net", "MySQL"],
    icon: Globe,
    url: "",
    image: "/lcrisdashboard.JPG",
  },
  {
    title: "Uppertech - Software Development Agency",
    description: "Built and maintained the company website for a full-service software development agency, showcasing portfolio, client testimonials, service offerings, and a client support portal.",
    tags: ["WordPress", "Elementor", "PHP"],
    icon: Code2,
    url: "https://uppertech.net/",
    image: "/uppertech.JPG",
  },
  {
    title: "A-Medical Supplies - Maternal Essentials Inventory System",
    description: "Built a desktop inventory and management system for maternal medical supplies using Excel VBA frontend with MSSQL database backend for tracking stock, orders, and deliveries.",
    tags: ["Excel VBA", "MSSQL", "Desktop App"],
    icon: PlusCircle,
    url: "",
    image: "/amed.JPG",
  },
  {
    title: "TalentPros Inc - Virtual Assistant Staffing Platform",
    description: "Developed a WordPress + Elementor corporate site for a global virtual assistant staffing agency, featuring client onboarding, meeting booking, contact forms, and company information pages.",
    tags: ["WordPress", "Elementor", "PHP"],
    icon: Users,
    url: "https://talentprosinc.com/",
    image: "/talentpros.png",
  },
  {
    title: "Volove Kosher - Kosher Certification Platform",
    description: "Built a React + Vite web platform for a global kosher certification authority, featuring certification services, facility inspection workflows, a Yoshon product database, and client management portal.",
    tags: ["React", "Vite", "JavaScript"],
    icon: ShieldCheck,
    url: "https://volovekosher.org/",
    image: "/vk.jpg",
  },
  {
    title: "Simchas Habayis - Coaching & Courses Platform",
    description: "Built a WordPress + Elementor platform for a marriage and relationship coaching practice, featuring course management, podcast integration, testimonials, and a client booking system.",
    tags: ["WordPress", "Elementor", "PHP"],
    icon: Heart,
    url: "https://simchashabayis.com/",
    image: "/simchas-habyis.png",
  },
  {
    title: "Pure & Pastry - Shopify Store",
    description: "Developed a full-featured Shopify e-commerce store for a gluten-free bakery, including custom product categories, customer accounts, and a modern storefront design.",
    tags: ["Shopify", "E-commerce", "Liquid"],
    icon: ShoppingBag,
    url: "https://pureandpastry.com/",
    image: "/pureandpastry.jpg",
  },
  {
    title: "The C Fund - Donor-Advised Fund Platform",
    description: "Built a full-stack donor-advised fund platform enabling tax-smart charitable giving, featuring secure account management, contribution tracking, and disbursement workflows overseen by accountants and attorneys.",
    tags: ["React", "Vite", "PostgreSQL"],
    icon: Heart,
    url: "https://thecfund.org/",
    image: "/thecfund.jpg",
  },
  {
    title: "Fishpond Inc - Shopify Store",
    description: "Built a Shopify-powered e-commerce store for a premium seafood market, featuring product catalog, customer accounts, store hours, and a seamless pickup/delivery ordering experience.",
    tags: ["Shopify", "E-commerce", "Liquid"],
    icon: ShoppingBag,
    url: "https://fishpondinc.com/",
    image: "/fishpond.png",
  },
  {
    title: "Digital Literacy Training Platform",
    description: "Led the Basic Digital Literacy Training program at Siayan Tech4ED, empowering community members with essential digital skills.",
    tags: ["Training", "Tech4ED", "Education"],
    icon: Monitor,
    url: "",
  },
  {
    title: "Media Production",
    description: "Created professional video and photo content using Adobe Photoshop, Premiere Pro, and other editing tools for government communications.",
    tags: ["Photoshop", "Premiere Pro", "Filmora"],
    icon: Film,
    url: "",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20 lg:py-28 bg-muted/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label="Portfolio" title="Featured Projects" description="Highlights from my career" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <AnimatedSection key={project.title} delay={i * 0.1}>
            <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover-lift group h-full flex flex-col">
              {project.image ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex flex-col flex-1">
                  <div className="h-44 bg-white overflow-hidden">
                    <img src={`${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`} alt={project.title} className="w-full h-full object-contain p-4" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2 inline-flex items-center gap-2">
                      {project.title}
                      <ExternalLink size={16} className="text-muted-foreground" />
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ) : project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex flex-col flex-1">
                  <div className="h-44 bg-white flex items-center justify-center">
                    <project.icon size={48} className="text-primary/40 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2 inline-flex items-center gap-2">
                      {project.title}
                      <ExternalLink size={16} className="text-muted-foreground" />
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ) : (
                <>
                  <div className="h-44 bg-white flex items-center justify-center">
                    <project.icon size={48} className="text-primary/40 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
