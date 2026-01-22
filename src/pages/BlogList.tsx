import { Link } from "react-router-dom";
import site from "../data/site.json";

export default function BlogList() {
  return (
    <div className="section">
      <div className="section-header">
        <h1>{site.blog.title}</h1>
        <p className="muted">{site.blog.subtitle}</p>
      </div>
      <div className="grid-3">
        {site.blog.posts.map((post) => (
          <div key={post.slug} className="card blog-card">
            <div className="blog-meta">{post.date} · {post.author}</div>
            <div className="card-title">{post.title}</div>
            <p className="muted">{post.excerpt}</p>
            <Link className="text-link" to={`/blog/${post.slug}`}>
              Read article
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
