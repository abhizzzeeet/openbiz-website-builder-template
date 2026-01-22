export default function Hero({ hero }: { hero: any }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="lead">{hero.subtitle}</p>
        <div className="hero-actions">
          <a className="cta-button" href={hero.ctaLink}>
            {hero.ctaText}
          </a>
          <a className="ghost-button" href={hero.secondaryLink}>
            {hero.secondaryText}
          </a>
        </div>
      </div>
      <div className="hero-card">
        <div className="hero-metric">
          <span className="metric-label">{hero.stat.label}</span>
          <span className="metric-value">{hero.stat.value}</span>
        </div>
        <div className="hero-list">
          {hero.highlights.map((item: string) => (
            <div key={item} className="pill">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
