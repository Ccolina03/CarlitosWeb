import { profile } from "../data/site";

const SiteFooter = () => {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-4 py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {profile.name}
          <span className="px-1.5 text-line">/</span>
          {profile.location}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-green" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="hover:text-green" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-green" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
