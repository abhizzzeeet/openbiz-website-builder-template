export default function Testimonials({ section }: { section: any }) {
  return (
    <section className="section">
      <div className="section-header">
        <h2>{section.title}</h2>
        <p className="muted">{section.subtitle}</p>
      </div>
      <div className="grid-3">
        {section.items.map((item: any) => (
          <div key={item.name} className="card">
            <p className="quote">"{item.quote}"</p>
            <div className="card-title">{item.name}</div>
            <p className="muted">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
