import { projects, Project } from "../data/site";

const CardBody = ({ project }: { project: Project }) => (
  <>
    <div className="flex items-start justify-between gap-3">
      <h3 className="text-xl tracking-tight">{project.name}</h3>
      {project.href ? (
        <span aria-hidden="true" className="font-mono text-sm text-sky">
          ↗
        </span>
      ) : null}
    </div>
    {project.status ? (
      <p className="mt-2 inline-flex rounded-full border border-green/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-green">
        {project.status}
      </p>
    ) : null}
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
  </>
);

const ProjectGrid = () => {
  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Projects</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name} className="min-w-0">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="panel flex h-full flex-col p-5 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                <CardBody project={project} />
              </a>
            ) : (
              <article className="panel flex h-full flex-col p-5">
                <CardBody project={project} />
              </article>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectGrid;
