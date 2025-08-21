export const About = () => {
  return (
    <section id="about" className="section-spacing bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-sans">
              <span className="text-primary">{"<"}</span>
              <span className="gradient-text">About</span>
              <span className="text-primary">{" />"}</span>
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate fullstack developer with 5+ years of experience
                building scalable web applications. I love turning complex
                problems into simple, beautiful, and intuitive solutions.
              </p>
              <p>
                My journey started with curiosity about how mobile applications
                can be used to automate everything, which led me to dive deep
                into both frontend and backend technologies. I believe in
                writing clean, maintainable code and assisting to create
                exceptional user experiences.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source projects, or enjoying a good cup of
                coffee while reading about the latest industry trends.
              </p>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="card-glow rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-6 text-primary font-mono">
                {">"} Quick Facts
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span>Nairobi, Kenya</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Experience:</span>
                  <span>5+ Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Focus:</span>
                  <span>Fullstack Development</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Availability:</span>
                  <span className="text-green-400">Open to Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
