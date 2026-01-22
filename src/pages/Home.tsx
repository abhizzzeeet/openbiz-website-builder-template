import site from "../data/site.json";
import Hero from "../components/sections/Hero";
import SectionRenderer from "../components/SectionRenderer";

export default function Home() {
  return (
    <div className="home">
      <Hero hero={site.home.hero} />
      {site.home.sections.map((section) => (
        <SectionRenderer key={section.type + section.title} section={section} />
      ))}
    </div>
  );
}
