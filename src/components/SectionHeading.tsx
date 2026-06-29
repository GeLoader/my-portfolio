import AnimatedSection from "./AnimatedSection";

interface Props {
  label: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ label, title, description }: Props) => (
  <AnimatedSection className="text-center mb-12 lg:mb-16">
    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
      {label}
    </span>
    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
      {title}
    </h2>
    {description && (
      <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
        {description}
      </p>
    )}
  </AnimatedSection>
);

export default SectionHeading;
