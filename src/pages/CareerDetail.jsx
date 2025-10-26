import { useParams, Link } from 'react-router-dom';
import careers from '../data/careers';
import './CareerDetail.css';

function CareerDetail() {
  const { id } = useParams();
  const career = careers.find((c) => c.id === parseInt(id));

  if (!career) {
    return (
      <div className="career-detail">
        <h2>Career not found</h2>
        <Link to="/careers">Back to Careers</Link>
      </div>
    );
  }

  return (
    <div className="career-detail">
      <h2>{career.title}</h2>
      <p className="desc">{career.description}</p>

      <div className="detail-block">
        <strong>Skills Needed:</strong>
        <ul>
          {career.skills.map((s, index) => (
            <li key={index}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="detail-block">
        <strong>Salary Range:</strong>
        <p>{career.salary || '₹4 LPA – ₹25 LPA (India, approx)'}</p>

        <strong>Education Required:</strong>
        <p>{career.education || 'Bachelor’s Degree in relevant field'}</p>
      </div>

      <div className="detail-block">
        <strong>Recommended Courses:</strong>
        <ul>
          <li><a href="https://www.coursera.org" target="_blank" rel="noreferrer">Coursera</a></li>
          <li><a href="https://www.udemy.com" target="_blank" rel="noreferrer">Udemy</a></li>
          <li><a href="https://www.edx.org" target="_blank" rel="noreferrer">edX</a></li>
        </ul>
      </div>

      <Link className="back-btn" to="/careers">← Back to Careers</Link>
      <div className="detail-block">
        <strong>Career Roadmap:</strong>
        <ol className="roadmap-list">
          {career.roadmap && career.roadmap.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>
      {career.colleges && (
        <div className="detail-block">
          <strong>Top Colleges in India:</strong>
          <ul className="college-list">
            {career.colleges.map((college, index) => (
              <li key={index}>🎓 {college}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default CareerDetail;
