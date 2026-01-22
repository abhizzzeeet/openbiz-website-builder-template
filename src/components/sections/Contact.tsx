export default function Contact({ section }: { section: any }) {
  return (
    <section id="contact" className="section contact">
      <div>
        <h2>{section.title}</h2>
        <p className="muted">{section.subtitle}</p>
      </div>
      <div className="contact-panel">
        <div>
          <div className="card-title">{section.emailLabel}</div>
          <p className="muted">{section.email}</p>
        </div>
        <div>
          <div className="card-title">{section.phoneLabel}</div>
          <p className="muted">{section.phone}</p>
        </div>
        <a className="cta-button" href={section.ctaLink}>
          {section.ctaText}
        </a>
      </div>
    </section>
  );
}
