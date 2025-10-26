import { useState } from 'react';
import careers from '../data/careers';
import './CareerCompare.css';

function CareerCompare() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');

  const selectedFirst = careers.find((c) => c.id === parseInt(first));
  const selectedSecond = careers.find((c) => c.id === parseInt(second));

  return (
    <div className="compare-container">
      <h2>Compare Careers</h2>

      <div className="select-block">
        <div>
          <label>Select First Career:</label>
          <select value={first} onChange={(e) => setFirst(e.target.value)}>
            <option value="">-- Select --</option>
            {careers.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Select Second Career:</label>
          <select value={second} onChange={(e) => setSecond(e.target.value)}>
            <option value="">-- Select --</option>
            {careers.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedFirst && selectedSecond && (
        <div className="comparison-table">
          <div className="column">
            <h3>{selectedFirst.title}</h3>
            <p><strong>Category:</strong> {selectedFirst.category}</p>
            <p><strong>Description:</strong> {selectedFirst.description}</p>
            <p><strong>Skills:</strong> {selectedFirst.skills.join(', ')}</p>
            <p><strong>Salary:</strong> {selectedFirst.salary}</p>
            <p><strong>Education:</strong> {selectedFirst.education}</p>
          </div>
          <div className="column">
            <h3>{selectedSecond.title}</h3>
            <p><strong>Category:</strong> {selectedSecond.category}</p>
            <p><strong>Description:</strong> {selectedSecond.description}</p>
            <p><strong>Skills:</strong> {selectedSecond.skills.join(', ')}</p>
            <p><strong>Salary:</strong> {selectedSecond.salary}</p>
            <p><strong>Education:</strong> {selectedSecond.education}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerCompare;
