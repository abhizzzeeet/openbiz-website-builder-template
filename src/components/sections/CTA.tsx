export default function CTA({ section }: { section: any }) {
  return (
    <section className="section cta">
      <div>
        <h2>{section.title}</h2>
        <p className="muted">{section.subtitle}</p>
      </div>
      <a className="cta-button" href={section.ctaLink}>
        {section.ctaText}
      </a>
    </section>
  );
}
