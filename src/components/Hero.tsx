import portrait from "../gallery/Screenshot_20230125_115845.png";
import { docs, profile } from "../data/site";

const Hero = () => {
  return (
    <section id="top" className="scroll-mt-24">
      <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="panel flex flex-col justify-between p-5 sm:p-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-green">
              {profile.company} · {profile.location}
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-paper sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg text-paper sm:text-xl">
              {profile.role}
              <span className="text-mist"> · {profile.team}</span>
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              {profile.summary}
            </p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm sm:text-base">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                See the docs
              </span>
              {docs
                .filter((doc) => doc.label !== "Client Switchover")
                .map((doc) => (
                <a
                  key={doc.href}
                  href={doc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky underline decoration-sky/70 underline-offset-4 hover:text-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
                >
                  {doc.label}
                </a>
              ))}
            </p>
          </div>
        </div>
        <div className="panel overflow-hidden">
          <img
            src={portrait}
            alt="Carlos Colina"
            className="h-64 w-full object-cover object-[center_18%] sm:h-80 lg:h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
