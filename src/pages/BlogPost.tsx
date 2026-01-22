import { useParams, Link } from "react-router-dom";
import site from "../data/site.json";

export default function BlogPost() {
  const { slug } = useParams();
  const post = site.blog.posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="section">
        <h1>Post not found</h1>
        <p className="muted">Try another article from the blog.</p>
        <Link className="text-link" to="/blog">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article className="section blog-post">
      <Link className="text-link" to="/blog">
        Back to blog
      </Link>
      <h1>{post.title}</h1>
      <div className="blog-meta">{post.date} · {post.author}</div>
      <div className="blog-content">
        {post.content.map((block, idx) => {
          if (block.type === "heading") return <h2 key={idx}>{block.text}</h2>;
          if (block.type === "quote") return <blockquote key={idx}>{block.text}</blockquote>;
          return <p key={idx}>{block.text}</p>;
        })}
      </div>
    </article>
  );
}
