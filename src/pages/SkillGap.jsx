import { useState } from 'react';
import careers from '../data/careers';
import './SkillGap.css';

function SkillGap() {
  const [selectedCareerId, setSelectedCareerId] = useState('');
  const [userSkills, setUserSkills] = useState('');
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);

  const handleCheckGap = () => {
    const selected = careers.find((c) => c.id === parseInt(selectedCareerId));
    if (!selected) return;

    const userSkillList = userSkills
      .toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const requiredSkills = selected.skills.map(s => s.toLowerCase());

    const matched = requiredSkills.filter(skill =>
      userSkillList.includes(skill)
    );

    const missing = requiredSkills.filter(skill =>
      !userSkillList.includes(skill)
    );

    setMatchedSkills(matched);
    setMissingSkills(missing);
  };

  return (
    <div className="gap-container">
      <h2>Skill Gap Highlighter</h2>

      <div className="form-block">
        <label>Select a Career:</label>
        <select value={selectedCareerId} onChange={(e) => setSelectedCareerId(e.target.value)}>
          <option value="">-- Choose --</option>
          {careers.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>

        <label>Enter Your Skills (comma-separated):</label>
        <input
          type="text"
          placeholder="e.g. python, communication, git"
          value={userSkills}
          onChange={(e) => setUserSkills(e.target.value)}
        />

        <button className="check-btn" onClick={handleCheckGap}>Check Skill Gap</button>
      </div>

      {selectedCareerId && (
        <div className="result-block">
          <h3>Matched Skills ✅</h3>
          {matchedSkills.length > 0 ? (
            <ul>
              {matchedSkills.map((skill, idx) => <li key={idx}>{skill}</li>)}
            </ul>
          ) : (
            <p>No matches found.</p>
          )}

          <h3>Missing Skills ❌</h3>
          {missingSkills.length > 0 ? (
            <ul>
              {missingSkills.map((skill, idx) => <li key={idx}>{skill}</li>)}
            </ul>
          ) : (
            <p>You're all set! No missing skills.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default SkillGap;
