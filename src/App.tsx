import { AppRoutes } from "./routes";
import site from "./data/site.json";
import { NavLink } from "react-router-dom";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <div className="logo-dot" />
          <div>
            <div className="brand-name">{site.brand.name}</div>
            <div className="brand-tagline">{site.brand.tagline}</div>
          </div>
        </div>
        <nav className="nav">
          {site.nav.map((item) => (
            <NavLink key={item.path} to={item.path} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
        <a className="cta-button" href={site.home.hero.ctaLink}>
          {site.home.hero.ctaText}
        </a>
      </header>

      <main className="main">
        <AppRoutes />
      </main>

      <footer className="footer">
        <div>
          <div className="brand-name">{site.brand.name}</div>
          <div className="muted">{site.brand.tagline}</div>
        </div>
        <div className="footer-meta">{site.footer.note}</div>
      </footer>
    </div>
  );
}
