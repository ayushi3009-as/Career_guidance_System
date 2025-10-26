import { Link } from 'react-router-dom';
import blogs from '../data/blogs';
import './BlogList.css';

function BlogList() {
  return (
    <div className="blog-list-container">
      <h2>Career Blog</h2>
      <div className="blog-grid">
        {blogs.map(blog => (
          <div key={blog.id} className="blog-card">
            <img src={blog.image} alt={blog.title} />
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p className="meta">By {blog.author} | {blog.date}</p>
              <p>{blog.content.slice(0, 100)}...</p>
              <Link to={`/blog/${blog.id}`} className="read-more">Read More →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogList;
