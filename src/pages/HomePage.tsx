import ExperienceList from "../components/ExperienceList";
import Hero from "../components/Hero";
import ProjectGrid from "../components/ProjectGrid";
import RouteNote from "../components/RouteNote";

const HomePage = () => {
  return (
    <div className="mx-auto flex max-w-page flex-col gap-16 px-4 py-8 sm:gap-20 sm:px-6 sm:py-12">
      <Hero />
      <ExperienceList />
      <ProjectGrid />
      <RouteNote />
    </div>
  );
};

export default HomePage;
