import { useParams, Link } from 'react-router-dom';
import blogs from '../data/blogs';
import './BlogDetail.css';

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <div>Blog not found</div>;

  return (
    <div className="blog-detail">
      <img src={blog.image} alt={blog.title} />
      <h1>{blog.title}</h1>
      <p className="meta">By {blog.author} | {blog.date}</p>
      <p className="content">{blog.content}</p>
      <Link to="/blog" className="back-link">← Back to Blog</Link>
    </div>
  );
}

export default BlogDetail;
