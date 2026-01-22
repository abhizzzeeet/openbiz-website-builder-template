export default function Stats({ section }: { section: any }) {
  return (
    <section className="section stats">
      <div className="section-header">
        <h2>{section.title}</h2>
        <p className="muted">{section.subtitle}</p>
      </div>
      <div className="grid-3">
        {section.items.map((item: any) => (
          <div key={item.label} className="stat-card">
            <div className="stat-value">{item.value}</div>
            <div className="muted">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
