export default function Features({ section }: { section: any }) {
  return (
    <section className="section">
      <div className="section-header">
        <h2>{section.title}</h2>
        <p className="muted">{section.subtitle}</p>
      </div>
      <div className="grid-3">
        {section.items.map((item: any) => (
          <div key={item.title} className="card">
            <div className="card-title">{item.title}</div>
            <p className="muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
