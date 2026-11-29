import { experiences, profile } from "../data/site";

const ExperienceList = () => {
  return (
    <section id="work" className="scroll-mt-24">
      <h2 className="mb-6 text-2xl font-medium tracking-tight sm:text-3xl">Work</h2>
      <ol className="timeline">
        {experiences.map((job, index) => (
          <li
            key={`${job.org}-${job.dates}`}
            className={`timeline-item ${index % 2 === 0 ? "is-left" : "is-right"} ${
              job.current ? "is-current" : ""
            }`}
          >
            <article className="panel p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">
                  {job.dates}
                </p>
                {job.current ? (
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky">
                    Live
                  </p>
                ) : null}
              </div>
              <h3 className="mt-2 text-xl tracking-tight">{job.role}</h3>
              <p className="mt-1 text-sm text-mist">
                {job.org}
                {job.team ? ` · ${job.team}` : ""}
                {` · ${job.location}`}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-paper/90">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
      <p className="mt-6 font-mono text-xs text-mist">
        {profile.education.school} · {profile.education.years}
      </p>
    </section>
  );
};

export default ExperienceList;
