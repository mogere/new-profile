import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Skills } from "../components/Skills";
import { Projects } from "../components/Projects";
import { Contact } from "../components/Contact";
import { Work } from "../components/Work";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Work />
      <Contact />

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground border-t border-border/50">
        <div className="container-custom">
          <p className="font-mono">
            © 2024 Philip Nyatichi. Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
