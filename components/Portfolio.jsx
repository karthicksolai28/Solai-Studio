import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          title="Recent work"
          intro="A few projects we are proud of, across web, apps and brands."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
