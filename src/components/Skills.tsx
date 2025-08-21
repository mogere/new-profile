const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Angular",
      "SASS",
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      "Node.js",
      "Java",
      "Express",
      "Springboot",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    title: "DevOps",
    icon: "☁️",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux"],
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: ["Git", "VSCode", "Figma", "Postman", "Tibco", "Webpack"],
  },
];

export const Skills = () => {
  return (
    <section className="section-spacing bg-secondary/20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">
            <span className="text-primary">{"<"}</span>
            <span className="gradient-text">Skills</span>
            <span className="text-primary">{" />"}</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="card-glow rounded-lg p-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl mb-4 text-center">{category.icon}</div>
              <h3 className="text-xl font-semibold mb-4 text-center text-primary font-mono">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="bg-background/50 rounded px-3 py-2 text-sm text-center border border-border/50 hover:border-primary/30 transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
