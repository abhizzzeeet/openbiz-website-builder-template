import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import CTA from "./sections/CTA";
import Stats from "./sections/Stats";

export default function SectionRenderer({ section }: { section: any }) {
  switch (section.type) {
    case "features":
      return <Features section={section} />;
    case "testimonials":
      return <Testimonials section={section} />;
    case "contact":
      return <Contact section={section} />;
    case "cta":
      return <CTA section={section} />;
    case "stats":
      return <Stats section={section} />;
    default:
      return null;
  }
}
