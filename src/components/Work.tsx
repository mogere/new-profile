import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Cooperative Bank Of Kenya ",
    description: "Front-end Developer April 2023 - present",
    tech: ["React", "Firebase", "SASS"],
    github: "https://github.com/mogere/ecommerce-site",
    demo: "",
    featured: true,
  },
  {
    title: "Commission On Revenue Allocation",
    description: "Business Applications Developer August 2021 - August 2022",
    tech: ["Next.js", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/mogere/mercan",
    demo: "",
    featured: false,
  },
  {
    title: "Incentro Africa",
    description:
      "Full-stack Developer & Cloud Presales consultant April 2019 - March 2021",
    tech: ["Springboot", "Postgresql", "JWT", "Docker"],
    github: "https://github.com/mogere/MemberAuthentication",
    demo: "https://demo.com",
    featured: true,
  },
];

export const Work = () => {
  return (
    <section id="projects" className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">
            <span className="text-primary">{"<"}</span>
            <span className="gradient-text">Work Experience</span>
            <span className="text-primary">{" />"}</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            My recent work experience is as below
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`card-glow rounded-lg p-6 animate-fade-in ${
                project.featured ? "lg:col-span-2" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-primary font-mono">
                  {project.title}
                </h3>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-primary/20 text-primary px-2 py-1 rounded text-sm font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary/30 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-primary to-primary-glow"
                  asChild
                >
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
