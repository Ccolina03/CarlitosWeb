import portrait from "../gallery/Screenshot_20230125_115845.png";
import { profile } from "../data/site";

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
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-ink/60 px-3 py-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">Now</dt>
              <dd className="mt-1 text-sm text-paper">Client switchover</dd>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 px-3 py-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">Mode</dt>
              <dd className="mt-1 text-sm text-paper">Active-passive</dd>
            </div>
            <div className="col-span-2 rounded-xl border border-line bg-ink/60 px-3 py-3 sm:col-span-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">School</dt>
              <dd className="mt-1 text-sm text-paper">U of A · Dec 2026</dd>
            </div>
          </dl>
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
