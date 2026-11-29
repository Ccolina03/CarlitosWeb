import { projects, Project } from "../data/site";

const links = (project: Project) =>
  [
    project.video ? { href: project.video, label: "Video" } : null,
    project.code ? { href: project.code, label: "Code" } : null,
  ].filter((link): link is { href: string; label: string } => link !== null);

const CardBody = ({ project }: { project: Project }) => (
  <>
    <h3 className="text-xl tracking-tight">{project.name}</h3>
    <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{project.summary}</p>
    <ul className="mt-4 flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mist"
        >
          {tag}
        </li>
      ))}
    </ul>
    <div className="mt-4 flex gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
      {links(project).map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="text-sky hover:text-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
        >
          {link.label}
        </a>
      ))}
    </div>
  </>
);

const ProjectGrid = () => {
  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Projects</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name} className="min-w-0">
            <article className="card flex h-full flex-col p-5">
              <CardBody project={project} />
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectGrid;
