import { useState } from 'react';
import careers from '../data/careers';
import { Link } from 'react-router-dom';
import './Careers.css';

function Careers() {
  const [interest, setInterest] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    const matched = careers.filter(c =>
      c.category.toLowerCase().includes(interest.toLowerCase()) ||
      c.title.toLowerCase().includes(interest.toLowerCase())
    );
    setResults(matched);
  };

  const saveCareer = (career) => {
    const saved = JSON.parse(localStorage.getItem('savedCareers')) || [];
    if (!saved.find(c => c.id === career.id)) {
      saved.push(career);
      localStorage.setItem('savedCareers', JSON.stringify(saved));
      alert('Career saved!');
    }
  };

  return (
    <div className="careers-page">
      <h2>Find Careers Based on Your Interests</h2>
      <form onSubmit={handleSearch} className="career-form">
        <input
          type="text"
          placeholder="E.g. technology, design, finance..."
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="career-list">
        {results.length === 0 && <p className="hint">Enter an interest to explore careers.</p>}
        {results.map(c => (
          <div key={c.id} className="career-card">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p><strong>Skills:</strong> {c.skills.join(', ')}</p>
            <button onClick={() => saveCareer(c)}>Save</button>
            <h3>
              <Link to={`/career/${c.id}`} className="career-link">{c.title}</Link>
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Careers;
